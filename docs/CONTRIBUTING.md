# Team Git workflow

## Choose your branch

- `feature/project-docs` is for the SCM Plan, CI Register, and repository guides. Alazar creates it and hands it off to Amanuael Kebede.
- `feature/rental-prototype` is for the demo and its test evidence. Amanuel Melkamu creates it, then hands it off to Beimnet Tadesse and Ahmed Yassin in that order.

Clone the repository once, then run the remaining commands from the checkout.

```sh
git clone https://github.com/alan-sultan/trust-infrastructure-p2p-rental.git
cd trust-infrastructure-p2p-rental
```

If you're creating your team's branch, start from an up-to-date `main`. The example uses the documentation branch. Use `feature/rental-prototype` for the prototype.

```sh
git switch main
git pull --ff-only
git switch -c feature/project-docs
```

If a teammate already pushed the branch, fetch it and set up tracking the first time you check it out.

```sh
git fetch origin
git switch --track origin/feature/project-docs
```

On later visits, use `git switch feature/project-docs` to return to your local branch. Use the prototype branch name in these commands when working on the prototype.

## Update, commit, and push

Before editing a shared branch, run `git status` to confirm you're on the right branch and have a clean working tree. Then run `git pull --ff-only` to bring in your teammate's commits. If Git reports that the histories have diverged, coordinate with the teammate who last pushed before proceeding.

Stage only the paths for your change, then review the staged changes. For example, the first documentation commit uses these commands.

```sh
git add docs/Software_Configuration_Management_Plan.pdf docs/CONTRIBUTING.md
git diff --cached --stat
git diff --cached -- docs/CONTRIBUTING.md
git commit -m "docs: add SCM plan and contribution guide"
```

For a new branch's first push, use `git push -u origin feature/project-docs` or `git push -u origin feature/rental-prototype`. Once tracking is set up, use `git push`. If a teammate needs to continue on your branch, open your commit on GitHub and send them the branch name and commit link.

## Open a pull request and request review

1. On GitHub, open **Pull requests → New pull request**. Set the base to `main` and the compare branch to your team's feature branch. If the branch already has an open pull request, use that one. New pushes to the branch update it.
2. Give the pull request a clear title. Describe what changed, identify the files reviewers should open, and include any checks you ran or links to test evidence.
3. After opening the pull request, use **Reviewers** to request a teammate's review. Address feedback on the same branch and reply on the pull request with the result. Alan merges after the reviews and fixes are complete.
