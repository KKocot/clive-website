/**
 * Centralized external link registry.
 *
 * All hardcoded URLs (GitLab, install scripts, Hive ecosystem) live here so we
 * can update or audit them in one place instead of grepping the codebase.
 */
export const LINKS = {
  GITLAB: "https://gitlab.syncad.com/hive/clive",
  GITLAB_README: "https://gitlab.syncad.com/hive/clive#readme",
  GITLAB_INSTALL: "https://gitlab.syncad.com/hive/clive#install",
  GITLAB_CLI_REFERENCE:
    "https://gitlab.syncad.com/hive/clive/-/blob/master/docs/cli_commands_structure.md",
  GITLAB_ISSUES: "https://gitlab.syncad.com/hive/clive/-/issues",
  GITLAB_RELEASES: "https://gitlab.syncad.com/hive/clive/-/releases",
  MIT_LICENSE: "https://opensource.org/licenses/MIT",
  INSTALL_SCRIPT: "https://gtg.openhive.network/get/clive/start_clive.sh",
  HIVE: "https://hive.io",
  HIVE_DOCS: "https://developers.hive.io/",
  BEEKEEPER: "https://gitlab.syncad.com/hive/beekeepy",
  WAX: "https://gitlab.syncad.com/hive/wax",
  BLOCKCHAIN_WARES: "https://blockchainwares.com.pl/",
  HIVE_TOOLS: "https://tools.openhive.network",
} as const;
