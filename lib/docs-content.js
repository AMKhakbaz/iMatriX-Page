// Documentation content. Block types: p (paragraph), ul (bullets), ol (numbered steps),
// table ({head, rows}), tip (callout), video (key of lib/media.js).
// Writing rules: describe what the user sees and gets; no setup, servers or third-party product names.

export const docs = {
    presentation: {
        title: 'Presentation Panel',
        summary:
            'Build slide decks from your dashboards’ charts, your own data, text and images. Present full screen with live filters, share with colleagues, and export to PDF.',
        video: 'presentation',
        sections: [
            {
                id: 'overview',
                title: 'What it is',
                blocks: [
                    {
                        type: 'p',
                        text: 'The Presentation Panel lets you assemble a deck the same way you would in a slide editor, except the charts are real iMatriX charts. Pick a chart from any dashboard you can see, or paste your own table, and drop it onto a slide. When you present, viewers can click a chart and change its filters on the spot.',
                    },
                    { type: 'p', text: 'It is made for analysts, project managers and anyone who reports results to clients or leadership and wants slides that always match the data.' },
                ],
            },
            {
                id: 'features',
                title: 'Key features',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'Charts from your dashboards, including project funnels, flow diagrams, price views and distribution plots, each with its own filters.',
                            'Charts from your own data: paste from a spreadsheet, upload a CSV or a workbook, or connect a database you already have access to.',
                            'Many chart types for your own data: bar, line, area, bars and lines, radar, waterfall, donut, treemap, scatter and bubble, sunburst, circle packing and flow (Sankey).',
                            'Ready-made layouts: Title, Title + chart, Two charts, Chart + takeaways, Big number, Section and Blank, plus dashboard pages with 4 or 6 charts.',
                            'Backgrounds from six presets or nine custom designs (solid, gradient, spotlight, dots, grid, stripes, diagonal, rings, checker) in any colour. Text colour adjusts for readability.',
                            'Value labels as numbers or percentages, ten colour themes, or recolour a single bar, slice or line with one click.',
                            'Charts are drawn larger than on a dashboard, with four size steps (S, M, L, XL), so they stay readable from the back of a room.',
                            'Light and Dark appearance, shapes, rounded and circular images, text styles from Title to Caption, and a footer with page numbers.',
                            'Present full screen with page transitions (fade, slide, zoom or none) and filters you can change live. Changes made while presenting are for that run only.',
                            'Share with named colleagues as viewers or editors. Several people can edit the same deck and see each other; edits are merged for you.',
                            'Export the whole deck as a PDF, straight from the browser.',
                            'Autosave on every change.',
                        ],
                    },
                ],
            },
            {
                id: 'getting-started',
                title: 'Getting started',
                blocks: [
                    {
                        type: 'ol',
                        items: [
                            'Open Presentation from the sidebar and choose New Slide. Name your deck.',
                            'Click New page and choose a layout. The picker shows a live miniature of each one.',
                            'Click a chart frame to open the chart picker. Choose a dashboard chart, or one from “Your own data”.',
                            'For your own data, open the Data tab and paste a table or upload a file. The first row holds headers, the first column holds labels, and every other column becomes a series of numbers.',
                            'Use the Filters, Labels, Colors and Style tabs to shape the chart. Click text or an image to edit it directly.',
                            'Press Present to see it full screen.',
                        ],
                    },
                    { type: 'tip', text: 'You need access to a dashboard’s data to show its charts. Without it, the chart appears as a labelled placeholder instead.' },
                ],
            },
            {
                id: 'tasks',
                title: 'Common tasks',
                blocks: [
                    { type: 'h3', text: 'Present a deck' },
                    {
                        type: 'table',
                        head: ['Key', 'Action'],
                        rows: [
                            ['Right arrow, Space, Page Down', 'Next page'],
                            ['Left arrow, Page Up', 'Previous page'],
                            ['Home / End', 'First / last page'],
                            ['F', 'Full screen'],
                            ['Esc', 'Leave'],
                        ],
                    },
                    { type: 'p', text: 'While presenting, click any chart to open its filters on the right, switch between numbers and percentages, then press Reset charts to return to the saved view.' },
                    { type: 'h3', text: 'Share a deck' },
                    {
                        type: 'p',
                        text: 'Choose Share, search for a colleague and give them view or edit access. People you share with can remove the deck from their own list; only you can delete it for everyone, and the confirmation tells you how many people will lose access.',
                    },
                    { type: 'h3', text: 'Export' },
                    { type: 'p', text: 'Press PDF in the editor, or the PDF button on any deck in the list. Each page is captured exactly as it looks on screen, in the current Light or Dark appearance.' },
                    { type: 'h3', text: 'Design your own background' },
                    { type: 'p', text: 'Next to the preset swatches, open the palette button. Choose a design, two colours (or hex codes), a direction and a pattern size, and use “Use on all pages” to apply it across the deck.' },
                ],
            },
            {
                id: 'tips',
                title: 'Tips and limits',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'A page holds up to 6 charts.',
                            'Images can be JPG, PNG, WebP, GIF, AVIF or SVG, up to 2 MB each.',
                            'Tables pasted into a chart are meant for small data sets (about 60 KB). For larger data, connect a database instead.',
                            'If a colleague saves while you are editing and your copy is out of date, the editor offers “Load the latest version” so nothing is overwritten silently.',
                            'Click a legend entry to hide or show a series, in the editor and while presenting.',
                        ],
                    },
                ],
            },
        ],
        related: ['ix-report', 'ix-engineer'],
    },

    'ix-report': {
        title: 'iX Report',
        summary:
            'Spreadsheet reports with today’s data, on demand. Upload your workbook once, attach a query to each sheet, and anyone with access downloads a fresh copy whenever they need it.',
        video: 'report',
        sections: [
            {
                id: 'overview',
                title: 'What it is',
                blocks: [
                    {
                        type: 'p',
                        text: 'A report in iX Report is your own spreadsheet workbook plus a query for each sheet that should hold data. Every time someone asks for it, the sheets are filled with current data, the formulas are recalculated, and the finished file is ready to download or arrives by email.',
                    },
                    { type: 'p', text: 'Your layout, formatting and formulas stay exactly yours. Only the data changes.' },
                ],
            },
            {
                id: 'features',
                title: 'Key features',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'Fresh data on every download. No more copying numbers into the same file by hand.',
                            'Bring your own workbook. Tables are filled below your headers and take on your formatting, including alternating rows and number formats.',
                            'One query per sheet, any sheet. The panel lists your workbook’s sheets and suggests the ones that look like raw data.',
                            'Email a report once, or schedule it daily, weekly or on any pattern you choose.',
                            'Bilingual email text (English and Persian) with your own editable signature.',
                            'Share a report with named people, or with everyone who has iX Report access.',
                            'Run history for every report, with plain-language warnings if a column in your sheet had no matching data.',
                            'Clear access levels, so people only see the actions that apply to them.',
                        ],
                    },
                ],
            },
            {
                id: 'levels',
                title: 'Access levels',
                blocks: [
                    { type: 'p', text: 'Each level includes everything in the levels below it.' },
                    {
                        type: 'table',
                        head: ['Level', 'Name', 'What you can do'],
                        rows: [
                            ['1', 'Use', 'Open the panel; download your own reports and those shared with you.'],
                            ['2', 'Build', 'Upload workbooks, write queries, choose a database you can read, and share a report.'],
                            ['3', 'Email', 'Email a report, once or on a schedule, to your own profile address.'],
                            ['4', 'Addresses', 'Keep an address book and send to other recipients (To, CC, BCC).'],
                        ],
                    },
                    { type: 'tip', text: 'Ask your administrator to raise your level if an action you need is missing.' },
                ],
            },
            {
                id: 'getting-started',
                title: 'Getting started',
                blocks: [
                    { type: 'h3', text: 'Download a report' },
                    {
                        type: 'ol',
                        items: [
                            'Open iX Report from the sidebar. Your reports and the ones in “Shared with me” appear as cards.',
                            'Open a report and press Download.',
                            'The file is prepared and downloads as the report name plus today’s date. Pressing Download twice simply joins the run already in progress.',
                        ],
                    },
                    { type: 'h3', text: 'Build a report' },
                    {
                        type: 'ol',
                        items: [
                            'Choose New report. The builder has three steps: Workbook, Data and Details.',
                            'Workbook: upload your workbook. The panel reads its sheets.',
                            'Data: choose a database and write a query for each sheet that should receive data. Column names are matched to your headers regardless of capitals, spaces or punctuation.',
                            'Details: name the report, add a description, and choose who can download it.',
                            'Save, then press Download to try it.',
                        ],
                    },
                ],
            },
            {
                id: 'tasks',
                title: 'Common tasks',
                blocks: [
                    { type: 'h3', text: 'Email a report' },
                    { type: 'p', text: 'Open the report’s email panel, check the preview of the message, and send it now. Level 3 sends to your own address; level 4 can also use your address book.' },
                    { type: 'h3', text: 'Schedule a report' },
                    { type: 'p', text: 'In the automation settings pick recipients, write the email text, and set the schedule. A preview shows the next run times before you save.' },
                    { type: 'h3', text: 'Share with colleagues' },
                    {
                        type: 'table',
                        head: ['Role', 'May'],
                        rows: [
                            ['Can download', 'See the report in “Shared with me”, download today’s workbook, see their own runs.'],
                            ['Can edit', 'Also change the name, description, workbook and queries, and see every run.'],
                            ['Owner', 'Also set up email and schedules, manage sharing, and delete.'],
                        ],
                    },
                    { type: 'p', text: 'People who download a shared report never see its queries.' },
                    { type: 'h3', text: 'Understand warnings' },
                    { type: 'p', text: 'After each run, the report lists any sheet columns that had no matching query column, and any that came back empty. Use it to fix a mismatched header in seconds.' },
                ],
            },
            {
                id: 'tips',
                title: 'Tips and limits',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'Data is read with the owner’s access. If the owner loses access to a database, the report stops with a clear reason instead of showing partial data.',
                            'A report can return up to 200,000 rows per query.',
                            'Charts, pivot tables and macros inside your workbook are not preserved; tables and formulas are.',
                            'Each person can have up to four reports running at once.',
                            'Finished files are kept for a limited time, so download what you need.',
                        ],
                    },
                ],
            },
        ],
        related: ['presentation', 'ix-engineer'],
    },

    'ix-engineer': {
        title: 'iX Engineer',
        summary:
            'Write a query on your data, turn it into interactive charts, arrange the charts into dashboards, and put dashboards in order as a story. Everyone sees live numbers, filtered the way they need.',
        video: 'engineer',
        sections: [
            {
                id: 'overview',
                title: 'What it is',
                blocks: [
                    {
                        type: 'p',
                        text: 'iX Engineer is where you build your own analysis. It has four parts that fit together: a Query asks a question of your data, a Chart draws the answer, a Dashboard arranges several charts on one page, and a Story shows dashboards one after another like a slideshow.',
                    },
                    { type: 'p', text: 'Whoever opens a chart or dashboard gets current data, and always only the data their own access allows.' },
                ],
            },
            {
                id: 'features',
                title: 'Key features',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'Queries with a colour-coded editor, a list of the tables you can use, and a one-click Run that shows the first rows and the columns it found.',
                            'Variables inside a query: put {{region}} where a value should be chosen, and wrap optional conditions in [[ … ]] so they disappear when nobody picks a value.',
                            '29 chart types: bars, bars and lines, pyramid, radar, lines, areas, waterfall, calendar heatmap, pie, donut, rose, funnel, treemap, histogram, box plot, scatter, bubble, heatmap, parallel coordinates, correlation matrix, sunburst, tree, flow (Sankey), network, a map of Iran by province, number card, gauge, table, cross-tab and heat table.',
                            'Switch a chart to another type in one click. Your columns carry over wherever they fit.',
                            'Calculate without leaving the chart: sum, average, count, distinct count, minimum, maximum, median, spread, percentiles, grouped by date (day, week, month and more), sorted, limited to the top N.',
                            'Bars and areas can be grouped, stacked or 100% stacked. Labels show numbers or percentages, in a colour that stays readable.',
                            'Charts can offer viewers their own controls: change the chart type, group by another column, split by a second one, pick another measure or calculation.',
                            'Click actions: filter the page, drill down level by level, open another chart in a pop-up, or follow a link.',
                            'A dashboard designer on a 12-column grid, with undo and redo, keyboard moves, and a preview that works like the real thing.',
                            'Dashboard filters (drop-down, multi-select, date range and more) that narrow every chart that has the column, or only the charts you pick.',
                            'Saved filter sets: keep “my usual view” for yourself, or publish one as the default for everyone.',
                            'Download any chart as PNG, JPG, vector SVG, spreadsheet or CSV. Dashboards work on phones: the grid stacks in reading order.',
                            'Share queries, charts, dashboards and stories with named people as viewers or editors, or with everyone who uses iX Engineer.',
                            'Use any saved chart as a live chart in the Presentation Panel. Edit the chart once and the slides follow.',
                        ],
                    },
                ],
            },
            {
                id: 'getting-started',
                title: 'Getting started',
                blocks: [
                    { type: 'h3', text: '1. Write a query' },
                    {
                        type: 'ol',
                        items: [
                            'Open iX Engineer from the sidebar, choose Calculator, then Queries, then New query.',
                            'Name it, choose a database you can read, and write a SELECT. Press Run (or Ctrl/⌘ + Enter) to see the result.',
                            'Save. The columns it returns are what charts can use.',
                        ],
                    },
                    { type: 'h3', text: '2. Build a chart' },
                    {
                        type: 'ol',
                        items: [
                            'Choose New chart and pick the saved query it is built on.',
                            'Pick a type. The chart draws straight away from sensible defaults.',
                            'Use the Data tab to choose the category, the split and the calculation. Use Look, Filters, Viewer and Click to polish it.',
                            'Name it and Save.',
                        ],
                    },
                    { type: 'h3', text: '3. Design a dashboard' },
                    {
                        type: 'ol',
                        items: [
                            'Open Designer and choose New dashboard.',
                            'Click elements (titles, text, cards, tabs, buttons) and charts to add them, or drag them onto the page.',
                            'Move and resize them by dragging, with the arrow keys, or by typing Column, Width, Row and Height.',
                            'On the Filters tab add a filter. Press Preview to try it, then Save.',
                        ],
                    },
                    { type: 'tip', text: 'To present dashboards in order, put them in a Story. See the Stories guide.' },
                ],
            },
            {
                id: 'tasks',
                title: 'Common tasks',
                blocks: [
                    { type: 'h3', text: 'Let viewers choose a value' },
                    { type: 'p', text: 'Add a variable to the query, such as WHERE region = {{region}}. In the Variables box give it a label, a type (text, number, date, date range, yes/no) and, if you like, a list of choices taken from a column or typed by you.' },
                    { type: 'h3', text: 'Filter a whole dashboard' },
                    { type: 'p', text: 'Open the dashboard’s Filters tab and choose Add a filter. It starts from a column of your data. Choose which charts it applies to, or leave it empty for all of them. Viewers see it at the top of the page.' },
                    { type: 'h3', text: 'Save a default view' },
                    { type: 'p', text: 'Set the filters the way you like, open the default-filters menu above them and save. Keep it for yourself, or make it the default for everyone who opens the dashboard.' },
                    { type: 'h3', text: 'Share' },
                    {
                        type: 'table',
                        head: ['Role', 'May'],
                        rows: [
                            ['Viewer', 'Open it, use the filters and controls it offers, and download.'],
                            ['Editor', 'Also change its content.'],
                            ['Owner', 'Also change who can see it, share it and delete it.'],
                        ],
                    },
                ],
            },
            {
                id: 'access',
                title: 'Access',
                blocks: [
                    { type: 'p', text: 'Access to iX Engineer is granted in four independent parts. Each one includes opening whatever is shared with you.' },
                    {
                        type: 'table',
                        head: ['Part', 'What you can do'],
                        rows: [
                            ['View', 'Open what others shared with you, use its controls and download.'],
                            ['Calculator', 'Write and save queries, build and share charts.'],
                            ['Designer', 'Build and share dashboards.'],
                            ['Story', 'Build and share stories.'],
                        ],
                    },
                    { type: 'tip', text: 'Ask your administrator to switch on the parts you need. You can hold Designer or Story without Calculator.' },
                ],
            },
            {
                id: 'tips',
                title: 'Tips and limits',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'A query is one SELECT of up to 3,000 characters.',
                            'Charts read up to 5,000 rows of a query. Summarise large tables in the query, or let the chart calculate for you.',
                            'A dashboard holds up to 120 elements.',
                            'When a variable is empty, the optional [[ … ]] block around it is left out.',
                            'If a chart shows a message instead of data, you probably lack access to its database. Ask the owner or your administrator.',
                        ],
                    },
                ],
            },
        ],
        related: ['stories', 'presentation'],
    },

    stories: {
        title: 'Stories',
        summary:
            'Put dashboards in order and present them page by page, like a slideshow with live data. Build a story in iX Engineer; watch and share it from the Stories panel.',
        video: 'stories',
        sections: [
            {
                id: 'overview',
                title: 'What it is',
                blocks: [
                    {
                        type: 'p',
                        text: 'A story is a named collection of dashboards shown one after another. Each page can carry its own title and a short note that tells the viewer what to look at. Viewers move through it with Previous and Next, and every dashboard stays live: they can still use its filters.',
                    },
                    { type: 'p', text: 'Use it for monthly reviews, client updates, or any meeting where you would otherwise copy charts into slides.' },
                ],
            },
            {
                id: 'features',
                title: 'Key features',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'Any dashboard you can open can be a page, and the same dashboard can appear twice.',
                            'Reorder pages by dragging or with the arrows.',
                            'A title and a note for every page, shown above the dashboard.',
                            'An opening page with the story’s name, its description and the list of pages. Switch it off if you want to start straight on the first dashboard.',
                            'Seven colour themes for the cover: iMatriX, Ocean, Forest, Sunrise, Bloom, Dusk and Graphite.',
                            'Optional play by itself: the story moves on after a number of seconds you choose.',
                            'A top bar with Previous, Next, a page picker and full screen. The left and right arrow keys work too.',
                            'Share with named people as viewers or editors, or with everyone who uses iX Engineer.',
                            'A viewer can open every page of a story through the story, even if the dashboards were not shared with them one by one. The data on each page still follows their own access.',
                        ],
                    },
                ],
            },
            {
                id: 'getting-started',
                title: 'Build a story',
                blocks: [
                    {
                        type: 'ol',
                        items: [
                            'Open iX Engineer from the sidebar and choose Story, then New story.',
                            'Give it a name and a short description, and choose a colour. The preview on the right updates as you go.',
                            'Choose Add dashboard, click the dashboards you want (click again to add one a second time) and press Done.',
                            'Reorder the pages. Open the note button on a page to give it a title and a note for the viewer.',
                            'Turn the opening page and Play by itself on or off, then Save.',
                        ],
                    },
                    { type: 'tip', text: 'You can only add dashboards that you can open yourself.' },
                ],
            },
            {
                id: 'tasks',
                title: 'Watch and share',
                blocks: [
                    { type: 'h3', text: 'Watch' },
                    {
                        type: 'ol',
                        items: [
                            'Open Stories from the sidebar. You see your own stories and the ones shared with you as cards.',
                            'Open a story. The opening page lists its pages; press Start.',
                            'Move with the Previous and Next buttons in the top bar, with the arrow keys, or jump with the page picker. The full-screen button fills the display.',
                        ],
                    },
                    { type: 'h3', text: 'Share' },
                    {
                        type: 'table',
                        head: ['Role', 'May'],
                        rows: [
                            ['Viewer', 'Watch the story and use the filters on its pages.'],
                            ['Editor', 'Also change its pages, order, notes and look.'],
                            ['Owner', 'Also change who can see it, share it and delete it.'],
                        ],
                    },
                    { type: 'p', text: 'Open the story and choose Share. Stories are private until you share them.' },
                ],
            },
            {
                id: 'tips',
                title: 'Tips and limits',
                blocks: [
                    {
                        type: 'ul',
                        items: [
                            'A story holds up to 40 pages.',
                            'Play by itself waits between 3 and 300 seconds per page (15 seconds if you do not choose).',
                            'Changes to a dashboard show up in every story that uses it.',
                            'If a page says it cannot load, the dashboard may have been deleted or its charts moved. Edit the story and remove or replace the page.',
                            'Building a story needs the Story part of iX Engineer access. Watching one does not.',
                        ],
                    },
                ],
            },
        ],
        related: ['ix-engineer', 'presentation'],
    },
};

export const docSlugs = Object.keys(docs);
