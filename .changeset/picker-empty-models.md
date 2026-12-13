---
"@simplia/agent-chat-react": patch
"simplia-agent-chat": patch
---

`ProviderAccountPicker` now explains an account without models. The model
control shows `noModelsLabel` instead of an empty box, and a status hint
(`noModelsHint`) tells the user to choose another account or connect a
provider. Both labels are optional and translatable.
