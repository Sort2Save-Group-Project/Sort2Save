# Git workflow for the Sort2Save team

## What Git and GitHub do

Git records snapshots of your project on your computer. Each snapshot is a **commit**, with a message describing the change. GitHub stores the shared copy so the team can collaborate.

- **Repository:** the project files and their version history.
- **Clone:** download the shared repository and its history for the first time.
- **Branch:** a separate line of work within the same project.
- **main:** the team's agreed, working version.
- **Stage:** select changes for your next commit.
- **Commit:** save a snapshot locally; this does not upload anything.
- **Push:** upload local commits to GitHub.
- **Pull:** bring changes from GitHub into your local branch.
- **Pull request (PR):** ask teammates to review a branch before merging it into main.
- **Merge:** combine the accepted changes into another branch.

## Publish the scaffold for the first time

This folder has been initialized locally with the branch name `main` and the GitHub remote `origin` pointing to `https://github.com/Sort2Save-Group-Project/Sort2Save.git`. No commit or push was made during scaffolding. The local branch has no commit yet; GitHub will show `main` once the first commit is pushed successfully.

From this project folder, inspect and publish:

```sh
git status
git add .
git diff --cached --stat
git commit -m "chore: scaffold Sort2Save mobile project"
git push -u origin main
```

Check the staged files before committing: `.env.local` and `node_modules` must not appear. The ignore file protects both. Never force a push to main. If someone has already created remote commits, fetch and reconcile their work before pushing.

Git may ask for your author name and email before the first commit. Set these to your own details; a GitHub privacy email is also fine. GitHub authentication is separate: use GitHub Desktop, GitHub CLI login, or a configured credential manager. Your GitHub website password is not used as an HTTPS Git password.

## Each teammate's first setup

Give teammates repository access through the GitHub organization/repository settings. Each person clones their own copy:

```sh
git clone https://github.com/Sort2Save-Group-Project/Sort2Save.git
cd Sort2Save
npm ci
cp .env.example .env.local
```

Each teammate fills in their own local environment file. Share credentials through an appropriate private channel, never a commit or PR comment.

## Normal workflow for a feature

Start with a clean working folder. Finish or save your current work before switching branches.

```sh
git switch main
git pull --ff-only origin main
git switch -c feature/waste-camera
```

Do the feature work, review it and commit the relevant files. The example below assumes the camera screen lives in `src/screens`:

```sh
git status
git diff
git add src/screens
git commit -m "feat: add waste photo capture"
git push -u origin feature/waste-camera
```

Open a pull request on GitHub from `feature/waste-camera` into `main`. Describe what changed and how it was checked. Have a teammate review it, address their feedback, then merge it. Everyone can pull main to receive the accepted work. Use short-lived branches such as `feature/login`, `feature/qr-scanner` and `fix/points-display`; you do not need a permanent branch for each person.

After a merge:

```sh
git switch main
git pull --ff-only origin main
npm ci
```

`npm ci` refreshes installed dependencies from the shared lockfile. Avoid independently regenerating the lockfile on every branch. Coordinate package changes and use `npx expo install <package>` for Expo/native libraries so compatible versions are selected.

## Conflicts and team habits

Git usually combines changes to different files automatically. If two branches change the same lines, Git can ask you to resolve a conflict. Read both versions, agree on the intended result, remove conflict markers, check the result and commit the resolution. Do not blindly discard another person's changes.

Keep commits focused, agree who is changing shared files, and pull main before starting a feature. Protect main on GitHub with PR reviews and checks when your repository plan supports those settings. These settings have not been changed by this scaffold.

Commit source files, configuration, `.env.example`, `package.json`, `package-lock.json` and documentation. Do not commit credentials, `node_modules`, generated builds or local environment files. If a real secret ever enters Git history, rotate it; deleting the latest file alone does not remove it from history.
