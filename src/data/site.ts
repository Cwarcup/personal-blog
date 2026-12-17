const statusEnabled = import.meta.env.STATUS_ENABLED !== 'false'

const site = {
  name: 'Curtis Warcup',
  title: 'Curtis Warcup — Full-stack developer building with Claude Code',
  tagline:
    'Full-stack developer in Vancouver. I build real tools with Claude Code — and I spent seven years leading teams at Apple before I wrote my first line.',
  email: 'curtis.gwarcup@gmail.com',
  links: {
    github: 'https://github.com/Cwarcup',
    linkedin: 'https://www.linkedin.com/in/curtiswarcup/',
  },
  status: {
    enabled: statusEnabled,
    text: 'Open to remote roles across North America.' as const,
  },
  analyticsToken: import.meta.env.PUBLIC_CF_BEACON_TOKEN as string | undefined,
}

export default site
