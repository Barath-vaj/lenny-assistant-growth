# UI/UX Design Document

## Overall Philosophy
The design of the Lenny Growth Assistant is focused on a modern, premium, minimal, and clear conversational interface, inspired by platforms like ChatGPT or Claude. The focus is exclusively on the content and interaction.

## Color Palette & Typography
- **Colors**: Utilizing `shadcn/ui` default neutral themes with subtle grays for sidebars and message bubbles. The primary color is a soft modern dark shade for the user message bubbles and primary buttons. 
- **Typography**: Inherits `Inter` (or the default system sans-serif font provided by Next.js), ensuring highly legible text for long-form reading (critical for Ship30 mode).
- **Prose**: `tailwindcss/typography` (`prose` class) is utilized for rendering markdown and long text blocks gracefully.

## Layout
- **Sidebar (Left)**: Contains the "New Chat" button and a scrollable list of historical sessions. The currently active session is highlighted. It gives an anchor to the user's workflow.
- **Main Chat Area**: Centered content area with a max-width for optimal reading length. 
- **Message Input Area**: Floating gradient base to naturally blend into the messages. A rounded input field creates an inviting "conversational" feel.

## Artifact Rendering
To elevate the user experience, rather than showing raw HTML or Markdown code blocks, the app parses code blocks labeled ````html` and seamlessly switches them into an iframe (ArtifactRenderer). This allows users to immediately visualize Landing Pages, Dashboards, and Reports without leaving the chat interface.

## Responsive Design
Built entirely on Tailwind CSS, though currently optimized for desktop web usage as standard for AI web app templates. 
