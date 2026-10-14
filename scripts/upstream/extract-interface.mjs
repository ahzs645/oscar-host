import { createHash } from 'node:crypto';

export const REPOSITORY = 'https://github.com/carlos-emr/carlos';
export const SOURCE_FILES = {
  messages: 'src/main/resources/oscarResources_en.properties',
  menu: 'src/main/webapp/WEB-INF/jsp/provider/mainMenu.jsp',
  search: 'src/main/webapp/WEB-INF/jsp/demographic/zdemographicfulltitlesearch.jsp',
  demographics: 'src/main/webapp/WEB-INF/jsp/demographic/edit-view.jsp',
  healthCareTeam: 'src/main/webapp/WEB-INF/jsp/demographic/displayHealthCareTeam.jsp',
  demographicCss: 'src/main/webapp/demographic/demographiceditdemographic.css',
  globalCss: 'src/main/webapp/share/css/global.css',
  scheduleCss: 'src/main/webapp/css/receptionistapptstyle.css',
  encounterCss: 'src/main/webapp/css/encounterStyles.css',
  schedule: 'src/main/webapp/WEB-INF/jsp/provider/appointmentprovideradminday.jsp',
  eforms: 'src/main/webapp/WEB-INF/jsp/eform/efmformslistadd.jsp',
  savedEforms: 'src/main/webapp/WEB-INF/jsp/eform/efmpatientformlist.jsp',
  eformManager: 'src/main/webapp/WEB-INF/jsp/eform/efmformmanager.jsp',
  importPartial: 'src/main/webapp/WEB-INF/jsp/eform/partials/import.jsp',
  importAction: 'src/main/java/io/github/carlos_emr/carlos/eform/actions/ManageEForm2Action.java',
  saveAction: 'src/main/java/io/github/carlos_emr/carlos/eform/actions/AddEForm2Action.java',
};
const hash = value => createHash('sha256').update(value).digest('hex');
const plain = value => value.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const messagesIn = value => [...value.matchAll(/<fmt:message\b[^>]*\bkey=["']([^"']+)["']/g)].map(match => match[1]);

export function readProperties(text) {
  const values = Object.create(null);
  for (const line of text.replace(/\\\r?\n\s*/g, '').split(/\r?\n/)) {
    if (/^\s*[#!]/.test(line)) continue;
    const match = /^\s*([^:=\s]+)\s*[:=]\s*(.*)$/.exec(line);
    if (match) values[match[1]] = plain(match[2].replace(/\\u([a-f0-9]{4})/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16))));
  }
  return values;
}

export function cssDeclarations(css, selector) {
  const result = {};
  for (const match of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!match[1].split(',').some(value => value.trim() === selector)) continue;
    for (const declaration of match[2].split(';')) {
      const at = declaration.indexOf(':');
      if (at > 0) result[declaration.slice(0, at).trim()] = declaration.slice(at + 1).replace(/\s*!important\s*$/, '').trim();
    }
  }
  return result;
}

export function extractInterface(files, revision) {
  for (const key of Object.keys(SOURCE_FILES)) if (typeof files[key] !== 'string') throw new Error(`Missing source input: ${key}`);
  if (!/^[a-f0-9]{40}$/.test(revision)) throw new Error('An immutable 40-character Git revision is required.');
  const properties = readProperties(files.messages);
  const label = key => {
    if (!properties[key]) throw new Error(`Upstream resource key missing: ${key}`);
    return properties[key];
  };
  const primary = cssDeclarations(files.globalCss, ':root');
  const color = value => {
    if (!value || !/^(#[a-f0-9]{3,8}|[a-z]+)$/i.test(value)) throw new Error(`Unrecognized upstream color: ${value}`);
    return value.toLowerCase();
  };
  const length = value => {
    if (!value || !/^\d+(?:\.\d+)?px$/.test(value)) throw new Error(`Unrecognized upstream dimension: ${value}`);
    return value;
  };
  const theme = {
    primary: color(primary['--carlos-primary']), link: color(primary['--carlos-link']), border: color(primary['--carlos-border']), text: color(primary['--carlos-text']),
    scheduleBackground: color(cssDeclarations(files.scheduleCss, 'body')['background-color']),
    hour: color(cssDeclarations(files.scheduleCss, '.scheduleTime00')['background-color']),
    quarter: color(cssDeclarations(files.scheduleCss, '.scheduleTimeNot00')['background-color']),
    sidebarWidth: length(cssDeclarations(files.demographicCss, '.MainTableLeftColumn')['max-width']),
    panelRadius: length(cssDeclarations(files.demographicCss, 'div.demographicSection')['border-radius']),
  };

  const navigation = [];
  const seenNav = new Set();
  const nav = files.menu.slice(files.menu.indexOf('<ul id="navlist">'), files.menu.indexOf('<td id="userSettings"'));
  for (const match of nav.matchAll(/<a\b[\s\S]*?<\/a>/g)) {
    const keys = messagesIn(match[0]);
    const key = keys.at(-1);
    if (!key || !properties[key] || seenNav.has(key) || /helpTitle|commonDashboard/.test(key)) continue;
    seenNav.add(key);
    navigation.push({ key, label: label(key), target: key === 'provider.appointmentProviderAdminDay.schedView' ? 'schedule'
      : key === 'provider.appointmentProviderAdminDay.search' ? 'search' : null });
  }
  for (const target of ['schedule', 'search']) if (!navigation.some(item => item.target === target)) throw new Error(`The ${target} navigation contract no longer matches.`);

  const searchModes = [];
  const modeMap = { search_name: 'name', search_phone: 'phone', search_dob: 'dob', search_address: 'address', search_hin: 'hin', search_chart_no: 'chart', search_demographic_no: 'demographic' };
  for (const match of files.search.matchAll(/<option\b[^>]*value=["']([^"']+)["'][\s\S]*?<\/option>/g)) {
    const key = messagesIn(match[0])[0];
    if (!key) continue;
    searchModes.push({ sourceValue: match[1], value: modeMap[match[1]] ?? null, label: label(key), key });
  }
  if (!searchModes.some(item => item.value === 'name')) throw new Error('The patient search contract no longer matches.');

  const panels = [];
  const seenPanels = new Set();
  const rightColumn = files.demographics.indexOf('class="rightSection"');
  for (const match of files.demographics.matchAll(/<div\b([^>]*class=["']demographicSection["'][^>]*)>/g)) {
    const section = files.demographics.slice(match.index + match[0].length).split(/<div\b[^>]*class=["']demographicSection["']/)[0];
    const heading = /<h3\b[^>]*>([\s\S]*?)<\/h3>/.exec(section)?.[1];
    if (!heading) throw new Error('Cannot resolve a demographic section heading.');
    const key = messagesIn(heading)[0] ?? null;
    const title = key ? label(key) : plain(heading);
    const id = /\bid=["']([^"']+)["']/.exec(match[1])?.[1] ?? (key?.split('.').at(-1) || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    if (!title || /<%|%>/.test(title)) throw new Error(`Dynamic heading needs review: ${id}`);
    if (seenPanels.has(id)) continue;
    seenPanels.add(id);
    panels.push({ id, title, key, column: rightColumn >= 0 && match.index > rightColumn ? 'right' : 'left' });
  }
  for (const id of ['demographic', 'contactInformation']) if (!panels.some(panel => panel.id === id)) throw new Error(`Demographic section contract changed: ${id}`);
  const teamHeading = /<h3\b[^>]*>([\s\S]*?)<\/h3>/.exec(files.healthCareTeam)?.[1];
  if (teamHeading && files.demographics.includes('displayHealthCareTeam')) {
    const key = messagesIn(teamHeading)[0];
    if (key) {
      const at = panels.findIndex(panel => panel.id === 'patientClinicStatus');
      panels.splice(at < 0 ? panels.length : at, 0, { id: 'healthCareTeam', title: label(key), key, column: 'right' });
    }
  }
  const headers = /<thead\b[^>]*>([\s\S]*?)<\/thead>/.exec(files.eforms)?.[1];
  if (!headers) throw new Error('Cannot resolve eForm table headings.');
  const eformColumns = messagesIn(headers).map(key => ({ key, label: label(key) }));
  if (eformColumns.length < 3) throw new Error('The eForm table contract no longer matches.');
  return {
    schemaVersion: 1, source: { repository: REPOSITORY, revision },
    screenshotEvidence: { date: '2026-01-16', revision: '381a938e0aa04fc71b7bbecb1669d8736b8c63dc', path: 'docs/ui-tests/test-1/test-1-results.md', status: 'historical-reference' },
    theme, navigation, searchModes, panels, eformColumns,
    files: Object.entries(SOURCE_FILES).map(([key, file]) => ({ key, path: file, sha256: hash(files[key]) })),
  };
}

export function compareInterfaces(previous, next) {
  const changes = [];
  if (!previous) return { changed: true, reviewRequired: true, changes: ['Initial source snapshot'], changedFiles: next.files.map(file => file.path) };
  for (const key of ['theme', 'navigation', 'searchModes', 'panels', 'eformColumns']) if (JSON.stringify(previous[key]) !== JSON.stringify(next[key])) changes.push(key);
  const changedFiles = next.files.filter(file => previous.files.find(old => old.path === file.path)?.sha256 !== file.sha256).map(file => file.path);
  const layout = data => ({ navigation: data.navigation.map(row => row.key), modes: data.searchModes.map(row => row.sourceValue), panels: data.panels.map(row => [row.id, row.column]), columns: data.eformColumns.map(row => row.key) });
  const reviewRequired = JSON.stringify(layout(previous)) !== JSON.stringify(layout(next)) || changedFiles.some(file => /\.(jsp|java|css)$/.test(file));
  return { changed: JSON.stringify(previous) !== JSON.stringify(next), reviewRequired, changes, changedFiles };
}

export function renderThemeCss(snapshot) {
  const names = { primary: 'primary', link: 'link', border: 'border', text: 'text', scheduleBackground: 'schedule-bg', hour: 'hour', quarter: 'quarter', sidebarWidth: 'sidebar-width', panelRadius: 'panel-radius' };
  return `/* Generated by sync:oscar-host from CARLOS ${snapshot.source.revision}. Do not edit. */\n.oscar-host[data-interface-version="current-source"] {\n` + Object.entries(names).map(([key, name]) => `  --oscar-${name}: ${snapshot.theme[key]};`).join('\n') + '\n}\n';
}

export function renderChangeReport(previous, next, diff) {
  return `# OSCAR host source refresh\n\nSource: [CARLOS ${next.source.revision}](${REPOSITORY}/tree/${next.source.revision})\n\nPrevious revision: ${previous?.source.revision ?? 'none'}\n\nInterface facts changed: ${diff.changes.join(', ') || 'none'}\n\nLayout/workflow review required: **${diff.reviewRequired ? 'yes' : 'no detected structural changes'}**\n\n## Changed source files\n\n${diff.changedFiles.map(file => `- [${file}](${REPOSITORY}/blob/${next.source.revision}/${file})`).join('\n') || 'None.'}\n\nThe generated snapshot updates menus, labels, section order and theme values. New search modes remain disabled until their matching logic is implemented. Upstream permission branches and patient records are not executed. Compare both interface references in Chromium, run the host workflow tests, and review changed workflow source before treating it as verified. The January 16, 2026 screenshots are a historical reference; current-source appearance remains inferred until checked against a running CARLOS instance.\n`;
}
