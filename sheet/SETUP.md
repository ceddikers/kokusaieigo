# Setting up the Google Sheet (about 5 minutes)

1. Go to **sheets.new** and name the Sheet, for example "Eigo Tango".
2. Menu: **Extensions → Apps Script**. Delete what is there, paste in everything from `Code.gs`, and save.
3. At the top, choose **setup** in the list of functions and press **Run**. Google asks for permission to edit
   your spreadsheets. Because the script is your own, it may say "Google hasn't verified this app": choose
   **Advanced**, then go to the project. The Sheet now has a `Daily` and a `Summary` tab.
4. Press **Deploy → New deployment**, click the gear and choose **Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone** (not "Anyone with a Google account")
5. Press **Deploy** and copy the **Web app URL**, which ends in `/exec`. Send me that link.

A school account may not offer "Anyone". If so, use a personal Google account for the Sheet.

If `Code.gs` changes later: paste the new one in, then **Deploy → Manage deployments → pencil → New version**.
That keeps the same link.

In `Summary`, red means a missed day, yellow means started but not finished, and 1/1 never turns red.
