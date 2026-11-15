# Updates: 
*Note for all adjustments we are making below we must make sure that everything is mobile responsive*

## Remove `web store of different browser downloads`

we currently listed Alfie to be downloaded across 3 browers `microsoft edge` `chrome` & `firefox`
we remove that entirely and only present 1 chromium download option with an underlyng download link of github releases zip file

*The download button forces their browsers irrespective of their setting of not asking for destination everytime, to choose location where to download the zip file*

### over the download button (with chromium svg on it & proper animation on icon) we play an instruction animation created completely using code

what this instruction with a cursor and real looking elements shows: 
1. download file using our download button (alfie-chromium.zip)
2. go to their native file system manager (`a file manager that looks like windows file explorer with some existing folders and files are drawn over there`)
3. extract the zip file (alfie)
4. head over to a chromium browser //extensions then enable developer mode
5. load unpacked that extracted folder (alfie)

under the download button write:
"if you already have an existing installation of alfie & want to update to the new version: v.[check_latest_version] 
1. go to Alfie settings page `gear icon on chat pop up when you click [Alt+shift+A]`
2. in general settings click on download migration file to preserve all your saved data including skills, conversation history, integrations, mcp etc 
3. download and extract the new zip file in the same location as your current installation. 
4. your file manager will ask permission: 'replace all files and folders in this destination?' select yes to all
5. open Alfie settings page & check if the existing data are preserved there or not. if not then go to general settings. click on upload migration file, upload the json file you downloaded earlier named `Alfie-migration.json` this recovers your existing data."

## Add a latest.json file

this file will be used to check latest version of the extension, use this file to check latest version and download the extension from github releases {`user will edit this later on their own`}
{
    "version": "1.0.0",
    "url": "<url_to_latest_release_zip>",
    "released_at": "2026-11-02T12:00:00Z",
    "release_notes": ""
}

## Remove website/dashboard and replace it with [Custom-Integrations]

this will be a place where we can list new integrations we create in future. make a dedicated folder for this & a json file which is easily editable

on very top write this small line "for custom integrations contact at lawglitch@outlook.com" {mailto}
- Make it clickable using [mailto:] protocol 
Main interface:
it will be a dynamic 3x3 grid similar to instagram explore page across both mobile and dekstop versions  with the videos on it auto playing without sound as previews just like instagram does & thumbnails on them we completely take inspiration from instagram /explore page here.
however their title is placed under those videos visible unlike instagram which hides them from grid and only shows on click

it will have a search bar for searching using regular search engine method to search different custom integrations

on click selected integration listing it pops up on users screen with full video playing automatically in loop (can be paused) above with a sound icon to enable sound
under it will be title with a [Get-Integration] button, on click that button leads them to whatever url was listed in there
under that will be full description scrollable

json update for listing new integrations are simple 
{
    id: "integration id",
    title: "integration title",
    description: "integration description",
    video_url: "integration video url supports youtube cdn & majority video hosts for videos or gif",
    thumbnail: "integration thumbnail url or default first frame it is optional and can be null",
    get_integration_url: "integration get integration url",
}

keep a dedicated file that user can update easily & results are instant without caching issues.

