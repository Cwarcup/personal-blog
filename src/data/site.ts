const statusEnabled = import.meta.env.STATUS_ENABLED !== 'false'

const site = {
  name: 'Curtis Warcup',
  title: 'Curtis Warcup — Full-stack developer building with Claude Code',
  tagline:
    'Full-stack developer in Vancouver, building real tools with Claude Code. Before that: seven years at Apple, the last few leading a team of 100+.',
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
