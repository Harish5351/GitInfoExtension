const gitCommands = [
  {
    cmd: 'git init',
    desc: 'Initializes a new Git repository.',
    example: 'git init',
  },
  {
    cmd: 'git status',
    desc: 'Shows the working tree status.',
    example: 'git status',
  },
  {
    cmd: 'git add .',
    desc: 'Stages all changes (new, modified, and deleted files) for the next commit.',
    example: 'git add .',
  },
  {
    cmd: 'git add [file]',
    desc: 'Stages a specific file for the next commit.',
    example: 'git add index.html',
  },
  {
    cmd: 'git status',
    desc: 'Shows the status of files in the working directory and staging area.',
    example: 'git status',
  },
  {
    cmd: 'git commit -m "[message]"',
    desc: 'Records the staged changes into the repository with a descriptive message.',
    example: 'git commit -m "Feat: Add login page"',
  },
  {
    cmd: 'git commit --amend',
    desc: 'Rewrites the last commit with newly staged changes, or updates the commit message.',
    example: 'git commit --amend',
  },

  // --- BRANCHING & MERGING ---
  {
    cmd: 'git branch',
    desc: 'Lists all local branches in the current repository.',
    example: 'git branch',
  },
  {
    cmd: 'git branch [name]',
    desc: 'Creates a new local branch.',
    example: 'git branch feature/checkout',
  },
  {
    cmd: 'git checkout [branch]',
    desc: 'Switches to a specified branch or commit.',
    example: 'git checkout main',
  },
  {
    cmd: 'git checkout -b [name]',
    desc: 'Creates a new branch and switches to it immediately.',
    example: 'git checkout -b fix/typo',
  },
  {
    cmd: 'git switch [branch]',
    desc: 'A newer command to switch branches (preferred over `checkout` for switching).',
    example: 'git switch develop',
  },
  {
    cmd: 'git merge [branch]',
    desc: 'Combines the history of the specified branch into the current branch.',
    example: 'git merge feature/login',
  },
  {
    cmd: 'git branch -d [name]',
    desc: 'Deletes the specified local branch (must be fully merged).',
    example: 'git branch -d old-branch',
  },

  // --- SHARING & UPDATING ---
  {
    cmd: 'git remote -v',
    desc: 'Lists the shortnames and URLs of the remote repositories.',
    example: 'git remote -v',
  },
  {
    cmd: 'git push',
    desc: 'Uploads local branch commits to the remote repository.',
    example: 'git push origin main',
  },
  {
    cmd: 'git pull',
    desc: 'Fetches and merges changes from the remote repository to the current branch.',
    example: 'git pull origin main',
  },
  {
    cmd: 'git fetch',
    desc: 'Downloads objects and refs from another repository without merging.',
    example: 'git fetch origin',
  },

  // --- INSPECTION & LOGGING ---
  {
    cmd: 'git log',
    desc: 'Shows the commit history for the current branch.',
    example: 'git log',
  },
  {
    cmd: 'git log --oneline',
    desc: 'Shows the commit history in a concise single-line format.',
    example: 'git log --oneline',
  },
  {
    cmd: 'git diff',
    desc: 'Shows changes between the working directory and the staging area.',
    example: 'git diff',
  },
  {
    cmd: 'git diff --staged',
    desc: 'Shows changes between the staging area and the last commit.',
    example: 'git diff --staged',
  },

  // --- UNDOING CHANGES ---
  {
    cmd: 'git reset [file]',
    desc: 'Unstages a file, keeping the changes in the working directory.',
    example: 'git reset index.js',
  },
  {
    cmd: 'git restore [file]',
    desc: 'Discards changes in the working directory (unmodified).',
    example: 'git restore styles.css',
  },
  {
    cmd: 'git revert [commit]',
    desc: 'Creates a new commit that undoes the changes made in a previous commit.',
    example: 'git revert HEAD',
  },
  {
    cmd: 'git stash',
    desc: 'Temporarily saves uncommitted changes (both staged and unstaged).',
    example: 'git stash',
  },
  {
    cmd: 'git stash pop',
    desc: 'Restores the most recently stashed changes and deletes the stash.',
    example: 'git stash pop',
  },
];

function copyCommand(command) {
  navigator.clipboard
    .writeText(command)
    .then(() => {
      console.log('Command copied to clipboard:', command);
    })
    .catch((err) => {
      console.error('Could not copy text: ', err);
    });
}

// 3. Generate the UI and attach listeners
document.addEventListener('DOMContentLoaded', () => {
  const commandListDiv = document.getElementById('command-list');

  gitCommands.forEach((commandObject) => {
    // ------------------------------------------------------------------
    // ➡️ PLACE THE NEW, STRUCTURED CODE HERE ⬅️
    // ------------------------------------------------------------------

    // 1. Create the main container
    const entryDiv = document.createElement('div');
    entryDiv.className = 'command-entry'; // ⬅️ Add class

    // 2. Create the details container (holds command name and desc)
    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'command-details'; // ⬅️ Add class

    // 3. Create command name element (span is better than H2 here)
    const nameSpan = document.createElement('span');
    nameSpan.className = 'command-name'; // ⬅️ Add class
    nameSpan.textContent = commandObject.cmd;

    // 4. Create description element
    const descP = document.createElement('p');
    descP.className = 'command-desc'; // ⬅️ Add class
    descP.textContent = commandObject.desc;

    // 5. Create copy button
    const copyButton = document.createElement('button');
    copyButton.className = 'copy-button'; // ⬅️ Add class
    copyButton.textContent = 'Copy';

    // 6. Attach click listener to copyButton
    copyButton.addEventListener('click', () => {
      copyCommand(commandObject.example);
    });

    // 7. Assemble the elements
    detailsDiv.appendChild(nameSpan);
    detailsDiv.appendChild(descP);

    entryDiv.appendChild(detailsDiv);
    entryDiv.appendChild(copyButton);

    commandListDiv.appendChild(entryDiv); // Append to the main container
    // ------------------------------------------------------------------
  });
});
