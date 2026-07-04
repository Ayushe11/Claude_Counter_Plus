const assert = require('assert');
const { buildConversationTranscript, buildHandoffPrompt } = require('../src/content/tokens.js');

const conversation = {
  current_leaf_message_uuid: 'leaf-1',
  chat_messages: [
    {
      uuid: 'user-1',
      sender: 'user',
      parent_message_uuid: 'root-1',
      content: [{ type: 'text', text: 'Please continue from the launch plan.' }]
    },
    {
      uuid: 'leaf-1',
      sender: 'assistant',
      parent_message_uuid: 'user-1',
      content: [{ type: 'text', text: 'We agreed to ship the draft next week.' }]
    }
  ]
};

const transcript = buildConversationTranscript(conversation);
assert.match(transcript, /User:/);
assert.match(transcript, /Assistant:/);
assert.match(transcript, /launch plan/);

const prompt = buildHandoffPrompt(conversation, { provider: 'chatgpt' });
assert.match(prompt, /continue this conversation/i);
assert.match(prompt, /ChatGPT/);
assert.match(prompt, /launch plan/);

console.log('handoff prompt test passed');
