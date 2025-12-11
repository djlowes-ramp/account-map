# Strategic Account Org Chart

An interactive web application for visualizing organizational structures in strategic account engagements. Built with React, TypeScript, React Flow, and Tailwind CSS.

![Org Chart Screenshot](https://via.placeholder.com/800x400?text=Org+Chart+Preview)

## Features

- **Interactive Org Chart Canvas**: Zoomable, pannable visualization of your org structure
- **Hierarchical Layout**: Automatic top-to-bottom layout with clear hierarchy
- **Node Cards**: Modern cards showing name, title, account role, and DRI badges
- **Relationship Types**: 
  - Solid lines for direct reporting relationships
  - Dotted/dashed lines for matrix and influence relationships
- **CRUD Operations**: Add, edit, and delete persons and relationships
- **Inspector Panel**: Right-side panel for editing node details
- **Legend**: Clear key explaining visual elements

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to the project directory
cd org-chart-app

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Production Build

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## Usage

### Navigating the Chart

- **Pan**: Click and drag on the canvas background
- **Zoom**: Use mouse wheel or the controls in the bottom-left corner
- **Select Node**: Click on any card to select it and open the inspector panel

### Adding a Person

1. Use the toolbar in the top-left corner
2. Click the "Add Person" tab
3. Fill in the required fields (Name, Title)
4. Optionally select a "Reports To" person to create a direct report relationship
5. Click "Add Person"

### Adding a Relationship

1. Use the toolbar in the top-left corner
2. Click the "Add Relationship" tab
3. Select the source (From) and target (To) nodes
4. Choose the relationship type (Solid or Dotted)
5. Optionally add a label
6. Click "Add Relationship"

### Editing a Person

1. Click on any card in the org chart
2. The inspector panel on the right will show the person's details
3. Edit any fields as needed
4. Click "Save Changes"

### Deleting a Person

1. Select the person by clicking their card
2. In the inspector panel, click "Delete Node"
3. Confirm the deletion

## Customizing the Org Structure

To modify the initial org structure, edit the file `src/data/seedData.ts`.

### Person Data Model

```typescript
interface OrgPerson {
  id: string;           // Unique identifier
  name: string;         // Person's full name
  title: string;        // Job title/role
  accountRole: AccountRole;  // 'Sell-to' | 'Build-with' | 'Sell-through' | 'Sell-with' | 'Advisory' | 'Executive Sponsor'
  isDRI?: boolean;      // Directly Responsible Individual flag
  department?: string;  // Department or team name
  notes?: string;       // Additional notes
}
```

### Relationship Data Model

```typescript
interface OrgRelationship {
  fromId: string;       // Source node ID
  toId: string;         // Target node ID
  type: 'solid' | 'dotted';  // Line style
  label?: string;       // Optional relationship label
}
```

### Example: Adding a New Person

```typescript
{
  id: 'new-person-1',
  name: 'John Smith',
  title: 'Solutions Architect',
  accountRole: 'Build-with',
  isDRI: false,
  department: 'Engineering',
  notes: 'Technical lead for integration projects.',
}
```

### Example: Adding a Relationship

```typescript
{
  fromId: 'partner-gm',  // Manager
  toId: 'new-person-1',  // Direct report
  type: 'solid',         // Direct reporting line
  label: 'Direct Report',
}
```

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Flow** - Graph/flowchart library
- **Tailwind CSS** - Utility-first CSS framework
- **Dagre** - Graph layout algorithm

## Project Structure

```
org-chart-app/
├── src/
│   ├── components/
│   │   ├── AddNodeForm.tsx      # Form for adding new persons
│   │   ├── InspectorPanel.tsx   # Right-side detail editing panel
│   │   ├── Legend.tsx           # Visual key/legend
│   │   ├── NodeCard.tsx         # Custom React Flow node component
│   │   ├── OrgChartCanvas.tsx   # Main canvas with React Flow
│   │   ├── RelationshipForm.tsx # Form for adding relationships
│   │   └── Toolbar.tsx          # Left-side collapsible toolbar
│   ├── data/
│   │   └── seedData.ts          # Initial org structure data
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   ├── utils/
│   │   └── layoutUtils.ts       # Dagre layout utilities
│   ├── App.tsx                  # Main application component
│   ├── main.tsx                 # Application entry point
│   └── index.css                # Global styles + Tailwind
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## License

MIT
