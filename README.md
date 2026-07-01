# UserManager

A clean, responsive team dashboard for managing users — add, edit, search, and delete team members with a live preview and toast notifications.

## Features

- 🏠 **Dashboard view** with total users, currently showing, and active roles stats
- ➕ **Add / Edit users** with a live avatar preview as you type
- 🔍 **Search** by name or role
- 🗑 **Delete confirmation modal** to prevent accidental removal
- 🎨 Auto-assigned avatar colors from an 8-color palette
- 📱 Fully responsive, no external dependencies

## Tech Stack

- HTML5
- CSS3 (no frameworks)
- Vanilla JavaScript (no libraries)

## Project Structure

```
UserManager/
├── index.html      # Markup
├── style.css        # Styling
├── script.js         # App logic (state, rendering, events)
├── README.md
├── LICENSE
├── CHANGELOG.md
└── .gitignore
```

## Getting Started

No build step required.

1. Clone the repo
   ```bash
   git clone https://github.com/harsh07xx/UserManager.git
   ```
2. Open `index.html` in your browser

That's it — it runs entirely client-side.

## Usage

- Click **+ Add User** to create a new team member
- Click **✏️ Edit** on any row to update their details
- Click **🗑** to remove a user (confirmation required)
- Use the search bar to filter by name or role

## License

MIT — see [LICENSE](LICENSE) for details.
