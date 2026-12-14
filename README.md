## UI/UX Pro Max plugin

The portfolio repository includes an Astryx-style plugin marketplace manifest at
`.agents/plugins/marketplace.json` for the upstream
[UI UX Pro Max skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

To install the plugin in a compatible Astryx agent environment, add this repository
as a plugin source and install **ui-ux-pro-max** from the marketplace:

```bash
git clone https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git
```

The marketplace entry tracks the upstream Claude marketplace metadata (currently
version **2.15.0**). Consult the upstream README for environment-specific setup
and usage instructions.
