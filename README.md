# wemakelearning.com

Source for my hand-coded portfolio site, https://wemakelearning.com.

The live files come from the web host through the **Pull live site from FTP**
workflow (Actions tab). It needs a repository secret named `FTP_PASSWORD`.

`form_tools/global/config.php` holds the database password, so it is kept
out of this public repo on purpose and lives only on the server.

## Deploys

Every push to `main` uploads the files it added or changed to the live site
over FTPS (**Deploy to wemakelearning.com** workflow). Deploys never delete
anything on the server. To remove a file from the site, delete it in the host's
file manager too. Run the workflow by hand with **upload everything** to push
the whole repo.
