# **App Name**: Manajemen Catatan Pribadi

## Core Features:

- Note Display: Display a list of notes fetched from initial data, showing the title, formatted creation date, and body.
- Add New Note: Allow users to add new notes with a title and body. The note is saved to the React state, incorporating features to limit the title and display the remaining characters.
- Delete Note: Enable users to delete existing notes, removing them from the state.
- Search Notes: Implement a search feature to filter notes by keywords in the title.
- Limit Title Characters: Restrict the title input to a maximum of 50 characters and display the number of remaining characters.
- Archive/Unarchive Notes: Implement archiving functionality to move notes between active and archived lists using an archived boolean property.

## Style Guidelines:

- Primary color: A soft, muted blue (#A0CFEC) to create a calming and organized feel.
- Background color: A very light off-white (#F9F7F3) to provide a clean and unobtrusive backdrop.
- Accent color: A light desaturated green (#B2D3C2) to add a subtle, natural touch to interactive elements.
- Font pairing: 'Inter' for headlines and 'Literata' for body text; 'Inter' is a sans-serif, and 'Literata' is a serif.
- Use simple, line-based icons for actions such as delete, archive, and search, maintaining a clean aesthetic.
- Organize the note list into two distinct sections: 'Active Notes' and 'Archive', clearly separated to enhance user experience.
- Implement subtle fade-in animations for newly added notes or transitions between active and archived states.