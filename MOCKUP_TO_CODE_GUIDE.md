# Mockup to Code Replication Guide
## Survey Editor Interface Implementation

**Author:** Product Designer with 10+ years experience
**Purpose:** Transform the survey editor mockup into a functional codebase
**Complexity Level:** Intermediate (Depth 2/5)

---

## Table of Contents
1. [Overview & Analysis](#overview--analysis)
2. [Component Breakdown](#component-breakdown)
3. [Technology Stack](#technology-stack)
4. [Implementation Guide](#implementation-guide)
5. [Code Examples](#code-examples)
6. [Best Practices](#best-practices)

---

## Overview & Analysis

### What We're Building
A survey editor interface with three main sections:
- **Left Panel:** Question list navigation (8 items)
- **Center Panel:** Question editor with inline controls
- **Right Panel:** Mobile preview simulation

### Key Features Identified
- Multi-tab navigation system
- Drag-and-drop question ordering
- Real-time preview sync
- Multiple question types support
- Responsive layout with fixed panels

---

## Component Breakdown

### 1. Top Navigation Bar
**Elements:**
- Breadcrumb trail (Home > Your project > Build > Editor)
- "Go back" button
- "Save Survey" primary action (blue)
- "Share" secondary action (outlined)

**Layout:** Fixed header, ~60px height, flex layout with space-between

### 2. Tab Navigation
**Tabs:**
- Survey Editor (active, with icon)
- Blocks
- Hidden Variables
- Sources
- Preview
- Settings

**Behavior:** Single active state, icon + text labels

### 3. Questions Panel (Left Sidebar)
**Width:** ~240px fixed
**Components:**
- Search input at top
- Scrollable question list
- Question type icons (radio, list, image, star, etc.)
- Drag handles (::) on each item
- Active state highlighting (Q3 is selected)
- "Add Question" button at bottom

### 4. Question Editor (Center Panel)
**Header Section:**
- Question badge (Q3 with edit icon)
- Question type dropdown (Multi Choice)
- Toolbar icons (translate, randomize, settings, comment, preview)
- Required toggle

**Content Areas:**
- Question text input
- Add notes field (optional)
- Options list with drag handles
- Option action buttons (From library, sort, randomize)

### 5. Preview Panel (Right)
**Width:** ~350px fixed
**Features:**
- Mobile device frame
- Real-time question preview
- "Open full preview" link
- Scaled content display

---

## Technology Stack

### Recommended Stack
**Frontend Framework:** React 18+ or Vue 3
- Component-based architecture fits naturally
- Rich ecosystem for drag-and-drop
- Strong state management options

**UI Component Library:**
- **Option 1:** Headless UI + Tailwind CSS (flexibility)
- **Option 2:** Material-UI (rapid development)
- **Option 3:** Ant Design (enterprise features)

**State Management:**
- Redux Toolkit or Zustand for complex state
- React Context for simpler implementations

**Drag-and-Drop:**
- `@dnd-kit/core` (modern, accessible)
- `react-beautiful-dnd` (proven, stable)

**Additional Libraries:**
- React Router for navigation
- Formik or React Hook Form for form handling
- Framer Motion for micro-interactions

---

## Implementation Guide

### Step 1: Project Setup
```bash
# Create React app with TypeScript
npx create-react-app survey-editor --template typescript

# Install core dependencies
npm install @dnd-kit/core @dnd-kit/sortable
npm install react-router-dom
npm install zustand # or redux toolkit
npm install tailwindcss
```

### Step 2: Layout Structure
Create the three-panel layout using CSS Grid or Flexbox:

```tsx
// Layout.tsx
<div className="survey-editor">
  <TopNavigation />
  <TabBar />
  <div className="editor-content">
    <QuestionsSidebar /> {/* 240px fixed */}
    <QuestionEditor />   {/* flex-1 */}
    <PreviewPanel />     {/* 350px fixed */}
  </div>
</div>
```

**CSS Strategy:**
- Use `display: grid` with `grid-template-columns: 240px 1fr 350px`
- Alternative: Flexbox with fixed widths
- Ensure panels are scrollable independently

### Step 3: State Architecture

**Data Structure:**
```typescript
interface Survey {
  id: string;
  title: string;
  questions: Question[];
}

interface Question {
  id: string;
  type: 'multiChoice' | 'text' | 'rating' | 'scale';
  text: string;
  notes?: string;
  required: boolean;
  options?: Option[];
}

interface Option {
  id: string;
  label: string;
  value: string;
  allowText?: boolean; // for "Other (please specify)"
}
```

**State Management Pattern:**
```typescript
// Using Zustand
const useSurveyStore = create((set) => ({
  questions: [],
  activeQuestionId: null,
  setActiveQuestion: (id) => set({ activeQuestionId: id }),
  updateQuestion: (id, updates) => set((state) => ({
    questions: state.questions.map(q =>
      q.id === id ? { ...q, ...updates } : q
    )
  }))
}));
```

### Step 4: Build Core Components

#### A. Questions Sidebar
**Features to implement:**
1. Search/filter functionality
2. Question type icons mapping
3. Drag-and-drop reordering
4. Active state management
5. Click to select question

**Key Implementation Points:**
- Use `@dnd-kit/sortable` for drag-and-drop
- Debounce search input (300ms)
- Virtual scrolling for 100+ questions (react-window)

#### B. Question Editor
**Dynamic rendering based on question type:**
```tsx
const QuestionEditor = () => {
  const activeQuestion = useActiveQuestion();

  return (
    <div className="question-editor">
      <EditorHeader question={activeQuestion} />
      <QuestionInput value={activeQuestion.text} />
      <NotesInput optional />

      {/* Dynamic section based on type */}
      {activeQuestion.type === 'multiChoice' && (
        <MultiChoiceOptions options={activeQuestion.options} />
      )}
    </div>
  );
};
```

#### C. Options List Component
**Implementation checklist:**
- [ ] Draggable option items
- [ ] Inline editing for option text
- [ ] Add/remove option buttons
- [ ] Special handling for "Other" option
- [ ] Icon indicators (star for special options)

### Step 5: Implement Tab Navigation
```tsx
const tabs = [
  { id: 'editor', label: 'Survey Editor', icon: EditIcon },
  { id: 'blocks', label: 'Blocks', icon: BlockIcon },
  // ... other tabs
];

const TabBar = () => {
  const [activeTab, setActiveTab] = useState('editor');

  return (
    <div className="tab-bar">
      {tabs.map(tab => (
        <Tab
          key={tab.id}
          active={activeTab === tab.id}
          onClick={() => setActiveTab(tab.id)}
        >
          {tab.icon && <tab.icon />}
          {tab.label}
        </Tab>
      ))}
    </div>
  );
};
```

### Step 6: Preview Panel
**Implementation approach:**
1. Create a mobile frame component (CSS-based)
2. Sync state from editor to preview
3. Scale content to fit mobile viewport
4. Use `transform: scale()` for responsive sizing

```tsx
const PreviewPanel = () => {
  const activeQuestion = useActiveQuestion();

  return (
    <div className="preview-panel">
      <div className="preview-header">
        <h3>Preview</h3>
        <a href="#">Open full preview →</a>
      </div>

      <div className="mobile-frame">
        <div className="scaled-content">
          <QuestionPreview question={activeQuestion} />
        </div>
      </div>
    </div>
  );
};
```

---

## Code Examples

### Example 1: Draggable Question Item
```tsx
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const QuestionItem = ({ question, isActive }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: question.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`question-item ${isActive ? 'active' : ''}`}
    >
      <span className="drag-handle" {...attributes} {...listeners}>
        ::
      </span>
      <QuestionTypeIcon type={question.type} />
      <span className="question-label">{question.text}</span>
    </div>
  );
};
```

### Example 2: Multi-Choice Options Editor
```tsx
const MultiChoiceOptions = ({ options, onUpdate }) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over.id) {
      const oldIndex = options.findIndex(o => o.id === active.id);
      const newIndex = options.findIndex(o => o.id === over.id);
      onUpdate(arrayMove(options, oldIndex, newIndex));
    }
  };

  return (
    <div className="options-section">
      <div className="options-header">
        <h4>Options</h4>
        <OptionsToolbar />
      </div>

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <SortableContext items={options}>
          {options.map((option) => (
            <OptionItem
              key={option.id}
              option={option}
              onUpdate={(updates) => updateOption(option.id, updates)}
            />
          ))}
        </SortableContext>
      </DndContext>

      <button className="add-option">+ New Option</button>
      <button className="add-other">+ Other, Please Specify</button>
    </div>
  );
};
```

### Example 3: Responsive Three-Panel Layout
```css
/* CSS Grid Approach */
.editor-content {
  display: grid;
  grid-template-columns: 240px 1fr 350px;
  height: calc(100vh - 120px); /* Subtract header + tabs */
  overflow: hidden;
}

.questions-sidebar,
.question-editor,
.preview-panel {
  overflow-y: auto;
  padding: 20px;
}

/* Responsive breakpoints */
@media (max-width: 1200px) {
  .editor-content {
    grid-template-columns: 240px 1fr;
  }
  .preview-panel {
    display: none; /* Hide on smaller screens */
  }
}

@media (max-width: 768px) {
  .editor-content {
    grid-template-columns: 1fr;
  }
  .questions-sidebar {
    position: absolute;
    z-index: 100;
    transform: translateX(-100%);
    transition: transform 0.3s;
  }
  .questions-sidebar.open {
    transform: translateX(0);
  }
}
```

### Example 4: Option Item with Inline Editing
```tsx
const OptionItem = ({ option, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [value, setValue] = useState(option.label);

  const handleSave = () => {
    onUpdate({ label: value });
    setIsEditing(false);
  };

  return (
    <div className="option-item">
      <span className="drag-handle">::</span>
      <span className="option-badge">{option.id}</span>

      {isEditing ? (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={handleSave}
          onKeyPress={(e) => e.key === 'Enter' && handleSave()}
          autoFocus
        />
      ) : (
        <span
          className="option-label"
          onClick={() => setIsEditing(true)}
        >
          {option.label}
        </span>
      )}

      {option.allowText && (
        <span className="text-input-indicator">📝</span>
      )}
    </div>
  );
};
```

---

## Best Practices

### Performance Optimization
1. **Virtualize long lists:** Use `react-window` for 50+ questions
2. **Debounce text inputs:** 300ms delay for search and editing
3. **Memoize preview component:** Prevent unnecessary re-renders
4. **Lazy load tab content:** Only render active tab

### Accessibility Considerations
1. **Keyboard navigation:**
   - Tab through questions
   - Arrow keys for option navigation
   - Enter to edit, Escape to cancel
2. **ARIA labels:**
   - `role="listbox"` for questions
   - `aria-selected` for active question
3. **Focus management:**
   - Return focus after drag-and-drop
   - Focus first input when adding questions

### State Management Tips
1. **Optimistic updates:** Update UI immediately, sync to server after
2. **Undo/redo stack:** Store action history for Ctrl+Z functionality
3. **Auto-save:** Debounced save every 3-5 seconds
4. **Conflict resolution:** Handle concurrent edits with timestamps

### Testing Strategy
1. **Unit tests:** Individual components (React Testing Library)
2. **Integration tests:** Drag-and-drop workflows (Cypress)
3. **E2E tests:** Full survey creation flow
4. **Visual regression:** Compare screenshots (Percy/Chromatic)

### Code Organization
```
src/
├── components/
│   ├── survey-editor/
│   │   ├── QuestionsSidebar/
│   │   ├── QuestionEditor/
│   │   ├── PreviewPanel/
│   │   └── TabBar/
│   └── shared/
│       ├── Button/
│       ├── Input/
│       └── Icon/
├── hooks/
│   ├── useSurveyStore.ts
│   ├── useAutoSave.ts
│   └── useDebounce.ts
├── types/
│   └── survey.types.ts
└── utils/
    ├── dragAndDrop.ts
    └── validation.ts
```

---

## Key Takeaways

### Critical Success Factors
1. **Component isolation:** Each panel should work independently
2. **State sync:** Keep editor and preview in sync without lag
3. **Drag-and-drop UX:** Smooth, predictable interactions
4. **Responsive design:** Graceful degradation on smaller screens

### Common Pitfalls to Avoid
- ❌ Over-engineering: Don't build features not in the mockup
- ❌ Tight coupling: Preview shouldn't depend on editor internals
- ❌ Missing error states: Handle API failures gracefully
- ❌ Poor performance: Test with 100+ questions early

### Next Steps
1. Set up project structure and dependencies
2. Build static layout first (no functionality)
3. Add state management and basic interactions
4. Implement drag-and-drop
5. Connect real-time preview
6. Add persistence layer (API/localStorage)
7. Polish animations and micro-interactions

---

**Estimated Implementation Time:** 40-60 hours for MVP
**Difficulty Level:** Intermediate to Advanced
**Required Skills:** React, TypeScript, State Management, CSS Grid/Flexbox

*This guide provides a practical foundation for replicating the survey editor mockup. Adapt and extend based on your specific requirements and constraints.*
