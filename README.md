claude-counter-plus

A browser extension that tracks your token usage on claude.ai — and when you run out, seamlessly hands your conversation off to ChatGPT or Gemini so you never have to start over.

Why

Claude's usage limits are great until you hit them mid-conversation. Normally that means either waiting out the cooldown or starting fresh somewhere else and re-explaining everything you were working on.

claude-counter-plus fixes the second problem: when your tokens run low, it automatically summarizes your current chat and hands it off to another LLM, so you can keep going without losing context.

Features


📊 Live token count — see exactly how many tokens you've used and have left
⏱ Cache timer — know when your context cache resets
📈 Usage bars — visual breakdown of usage at a glance
🔄 Auto handoff (new) — when tokens run out, the extension calls the API to generate a brief summary of your conversation and hands it off to ChatGPT or Gemini, so you can pick up right where you left off
🧵 No manual re-explaining — your context, goals, and key details carry over automatically

How the handoff works

The extension monitors your remaining tokens on claude.ai in real time.
When you're close to the limit, it triggers a summarization API call that condenses your conversation into a concise brief (key context, what you were trying to do, relevant details).
It opens your chosen destination — ChatGPT or Gemini — and pastes the brief in as your opening message.
You continue the conversation there, with the new LLM already caught up.


Installation


Clone this repo
Load it as an unpacked extension in your browser (chrome://extensions → Developer mode → Load unpacked)
Visit claude.ai and start chatting — the counter and handoff button will appear automatically


Usage


Watch the token counter and usage bars while you chat as normal.
When you're running low, click Handoff (or let it trigger automatically, depending on your settings).
Choose ChatGPT or Gemini as your destination.
Your summarized context opens there — keep working without missing a beat.


Configuration


Set your preferred fallback LLM (ChatGPT, Gemini, or ask each time)
Adjust the token threshold at which handoff is offered
Toggle auto-handoff on/off


License

MIT — same as the upstream project. See LICENSE.

Contributing

Issues and PRs welcome, especially around:


Support for additional LLMs as handoff targets
Improving summarization quality/brevity
UI polish for the handoff flow

