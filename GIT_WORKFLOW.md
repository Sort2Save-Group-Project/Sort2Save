# Git Workflow Guide

How the Sort2Save team publishes the project and collaborates through branches, pushes, pulls and pull requests.

## 1. Ground rules

1. **Never commit directly to `main`.** `main` should always be in a state the whole team can pull and run.
2. **One branch per task.** Small, focused branches are easier to review.
3. **Every change goes through a pull request (PR)** and is reviewed by at least one teammate other than the author.
4. **Never commit secrets** (`.env.local`, API keys, service-role keys). Only `.env.example` templates are committed.
5. **Pull before you start, push when you stop.** Frequent small syncs avoid large conflicts.

## 2. One-time setup

### Configure your identity

```sh
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

Use the email attached to your GitHub account so commits are linked to you.

### Authentication

GitHub does not accept account passwords for Git over HTTPS. Use one of:

- **GitHub CLI:** `gh auth login` (simplest)
- **SSH key:** generate with `ssh-keygen -t ed25519`, add the public key in GitHub, then use the SSH clone URL
- **Personal access token** used as the password over HTTPS

## 3. Publishing the scaffold (lead developer, once)

1. Create an **empty** repository on GitHub (no README, `.gitignore` or licence, since the project already has them).
2. In the project folder:

```sh
git init                      # skip if already initialised
git branch -M main
git status                    # confirm .env.local and node_modules are NOT listed
git add .
git commit -m "chore: initial Expo scaffold"
git remote add origin <repository-url>
git push -u origin main
```

3. Check on GitHub that `.env.local` and `node_modules` are not in the repository.
4. Invite teammates under **Settings > Collaborators** (or add them to the organisation/team).
5. Recommended: protect `main` under **Settings > Branches > Add rule**:
   - Require a pull request before merging
   - Require at least 1 approval
   - Block force pushes

## 4. Joining the project (teammates)

```sh
git clone <repository-url>
cd Sort2Save
nvm install && nvm use       # if using nvm
npm ci
cp .env.example .env.local
```

## 5. Daily workflow

### Step 1: Update `main`

```sh
git switch main
git pull origin main
```

`git pull` is `git fetch` plus a merge. If it reports changes to `package-lock.json`, run `npm ci`.

### Step 2: Create a branch

```sh
git switch -c feature/camera-screen
```

Branch naming: `type/short-description` in lowercase with hyphens.

| Type | Example |
| --- | --- |
| `feature/` | `feature/qr-scanner` |
| `fix/` | `fix/login-crash` |
| `docs/` | `docs/update-readme` |
| `chore/` | `chore/update-dependencies` |

### Step 3: Make changes and review them

```sh
git status          # what changed
git diff            # exact line changes (unstaged)
git diff --staged   # exact line changes (staged)
```

### Step 4: Stage and commit

```sh
git add src/screens/CameraScreen.js
git commit -m "feat: add camera permission request"
```

- Prefer naming files to `git add .`, and always check `git status` first so you never stage `.env.local`.
- Commit small, logical steps. Write the message in the imperative: "add", not "added".
- Prefixes: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`.

### Step 5: Push your branch

First push of a new branch:

```sh
git push -u origin feature/camera-screen
```

Afterwards, simply:

```sh
git push
```

### Step 6: Open a pull request

1. Go to the repository on GitHub and click **Compare & pull request** (or run `gh pr create`).
2. Set **base: `main`** and **compare: your branch**.
3. Fill in the template: what changed, why, how you tested it, screenshots for UI changes.
4. Request a reviewer. Mark it as **Draft** if it is not ready yet.

### Step 7: Respond to review

Make the requested changes on the same branch, then:

```sh
git add <files>
git commit -m "fix: address review feedback"
git push
```

The PR updates automatically.

### Step 8: Merge and clean up

After approval, merge on GitHub (**Squash and merge** keeps history tidy). Then locally:

```sh
git switch main
git pull origin main
git branch -d feature/camera-screen
```

## 6. Pulling in detail

| Command | What it does |
| --- | --- |
| `git fetch origin` | Downloads remote changes without touching your files |
| `git pull origin main` | Fetches and merges `main` into your current branch |
| `git pull --rebase origin main` | Fetches and replays your commits on top (linear history) |
| `git log --oneline --graph --all` | Shows branch history visually |

**Update a feature branch with the latest `main`:**

```sh
git fetch origin
git switch feature/camera-screen
git merge origin/main
```

If `git pull` complains about uncommitted changes, either commit them or run `git stash`, pull, then `git stash pop`.

## 7. Pushing in detail

- `git push` sends commits on your current branch to its upstream.
- `git push -u origin <branch>` links a new local branch to the remote one.
- If a push is **rejected** because the remote has newer commits, run `git pull` (or `git pull --rebase`), resolve any conflicts, then push again.
- **Do not use `git push --force`** on shared branches. If you must after a rebase of your own branch, use `git push --force-with-lease`, and never on `main`.

## 8. Resolving merge conflicts

A conflict happens when two people edit the same lines. Git marks them:

```text
<<<<<<< HEAD
your version
=======
their version
>>>>>>> origin/main
```

1. Open each conflicted file (`git status` lists them).
2. Decide the correct final content, then delete the `<<<<<<<`, `=======` and `>>>>>>>` lines.
3. Stage and finish:

```sh
git add <resolved-file>
git commit        # completes the merge
git push
```

To abort a merge and start over: `git merge --abort`.

**`package-lock.json` conflicts:** do not edit by hand. Take `main`'s version (`git checkout origin/main -- package-lock.json`), then re-run `npm install` to apply your dependency change and commit the result.

## 9. Dependency changes

- Add packages with `npx expo install <package>` so Expo picks a compatible version.
- Commit **both** `package.json` and `package-lock.json` in the same commit.
- Mention the change in the PR so teammates know to run `npm ci`.
- Coordinate Expo SDK upgrades with the team's Expo Go support before merging.

## 10. Reviewing a pull request

- Pull the branch locally to test it: `git fetch origin && git switch feature/their-branch` (or `gh pr checkout <number>`).
- Check: does it run, is the scope focused, are there no secrets or stray files, is the code readable?
- Leave specific, kind comments. Approve once concerns are addressed.
- Backend rule to enforce: the phone must never assign itself points, and AI keys must never appear in app code.

## 11. Undoing mistakes

| Situation | Command |
| --- | --- |
| Discard unstaged edits to a file | `git restore <file>` |
| Unstage a file | `git restore --staged <file>` |
| Amend the last commit message (not yet pushed) | `git commit --amend` |
| Undo the last commit but keep changes | `git reset --soft HEAD~1` |
| Undo a pushed commit safely | `git revert <commit-hash>` |
| Recover "lost" commits | `git reflog` |

### If a secret is committed

1. **Treat it as compromised and rotate/revoke it immediately.** Removing it from Git history is not enough once pushed.
2. Tell the team lead.
3. Remove it from the code and history (for example with `git filter-repo`) only after rotating.

## 12. Quick checklist before opening a PR

- [ ] Branched from an up-to-date `main`
- [ ] `git status` shows no `.env.local`, keys or `node_modules`
- [ ] App starts (once `App.js` exists) and `npm run check:dependencies` passes
- [ ] `package.json` and `package-lock.json` committed together if dependencies changed
- [ ] Clear PR title and description, screenshots for UI changes
- [ ] Reviewer requested
