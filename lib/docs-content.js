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
        related: ['ix-report'],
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
        related: ['presentation'],
    },
};

export const docSlugs = Object.keys(docs);
