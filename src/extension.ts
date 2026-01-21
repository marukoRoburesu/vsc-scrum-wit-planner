import * as vscode from 'vscode';
import { SCRUM_SKILL_PROMPT, CSV_FORMAT_INSTRUCTIONS } from './skillPrompt';

const PARTICIPANT_ID = 'scrum-work-items.scrum';

interface ScrumChatResult extends vscode.ChatResult {
    metadata: {
        command: string;
    };
}

export function activate(context: vscode.ExtensionContext) {
    const handler: vscode.ChatRequestHandler = async (
        request: vscode.ChatRequest,
        chatContext: vscode.ChatContext,
        stream: vscode.ChatResponseStream,
        token: vscode.CancellationToken
    ): Promise<ScrumChatResult> => {

        // Determine the fields mode based on command
        let fieldsMode = 'standard';
        let additionalInstructions = '';

        if (request.command === 'minimal') {
            fieldsMode = 'minimal';
            additionalInstructions = 'Use MINIMAL fields mode: only Title, Description, and Acceptance Criteria.';
        } else if (request.command === 'comprehensive') {
            fieldsMode = 'comprehensive';
            additionalInstructions = 'Use COMPREHENSIVE fields mode: include all standard fields plus Area Path suggestion, Sprint suggestion, Dependencies, and Risk notes.';
        } else if (request.command === 'csv') {
            additionalInstructions = CSV_FORMAT_INSTRUCTIONS + '\n\nOutput the work items in CSV format ready for Azure DevOps import.';
        }

        // Build the messages for the language model
        const messages = [
            vscode.LanguageModelChatMessage.User(SCRUM_SKILL_PROMPT),
        ];

        if (additionalInstructions) {
            messages.push(vscode.LanguageModelChatMessage.User(additionalInstructions));
        }

        messages.push(vscode.LanguageModelChatMessage.User(
            `Generate Azure DevOps work items for the following description:\n\n${request.prompt}`
        ));

        try {
            // Select an available chat model
            const models = await vscode.lm.selectChatModels({
                vendor: 'copilot',
                family: 'gpt-4o'
            });

            if (models.length === 0) {
                // Fallback to any available model
                const fallbackModels = await vscode.lm.selectChatModels();
                if (fallbackModels.length === 0) {
                    stream.markdown('No language model available. Please ensure GitHub Copilot is installed and authenticated.');
                    return { metadata: { command: request.command || 'default' } };
                }
                models.push(fallbackModels[0]);
            }

            const model = models[0];
            const response = await model.sendRequest(messages, {}, token);

            // Stream the response
            for await (const chunk of response.text) {
                stream.markdown(chunk);
            }

        } catch (error) {
            if (error instanceof vscode.LanguageModelError) {
                stream.markdown(`Error: ${error.message}`);
                if (error.code === 'NoPermissions') {
                    stream.markdown('\n\nPlease ensure you have access to GitHub Copilot Chat.');
                }
            } else {
                throw error;
            }
        }

        return { metadata: { command: request.command || 'default' } };
    };

    // Create the chat participant
    const participant = vscode.chat.createChatParticipant(PARTICIPANT_ID, handler);

    participant.iconPath = new vscode.ThemeIcon('checklist');

    // Add follow-up provider for suggested next actions
    participant.followupProvider = {
        provideFollowups(
            result: ScrumChatResult,
            context: vscode.ChatContext,
            token: vscode.CancellationToken
        ): vscode.ProviderResult<vscode.ChatFollowup[]> {
            const followups: vscode.ChatFollowup[] = [];

            if (result.metadata.command !== 'csv') {
                followups.push({
                    prompt: 'Export these work items as CSV for Azure DevOps import',
                    command: 'csv',
                    label: 'Export as CSV'
                });
            }

            if (result.metadata.command === 'minimal') {
                followups.push({
                    prompt: 'Add effort estimates, priorities, and tags to these work items',
                    label: 'Add standard fields'
                });
            }

            return followups;
        }
    };

    context.subscriptions.push(participant);
}

export function deactivate() {}
