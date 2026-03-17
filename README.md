# PWR UI React

A modern React UI component library built with TypeScript, Tailwind CSS, and Storybook.

## 📚 Documentation

**Live Storybook:** [pwrui-react.surge.sh](http://pwrui-react.surge.sh)

Browse the interactive component documentation to see all available components with live examples, props documentation, and usage guidelines.

## ✨ Features

- 🎨 **Atomic Design** - Components organized following atomic design principles (atoms, molecules, organisms, templates)
- 🔷 **TypeScript** - Full TypeScript support with comprehensive type definitions
- 🎯 **Tailwind CSS** - Styled with Tailwind CSS v4 for utility-first styling
- 📖 **Storybook** - Interactive documentation with live examples
- ♿ **Accessibility** - Built with a11y best practices in mind (WIP)
- ⚡ **Vite** - Fast development and build tooling
- 🧪 **Vitest** - Unit testing with Vitest and Playwright for browser testing

## 📦 Installation

```bash
pnpm install
```

## 🚀 Getting Started

### Development Server

```bash
pnpm dev
```

### Storybook

Run Storybook locally to develop and preview components:

```bash
pnpm storybook
```

This will start Storybook on [http://localhost:6006](http://localhost:6006)

### Build Storybook

Build a static version of Storybook for deployment:

```bash
pnpm build-storybook
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── atoms/          # Basic building blocks (Button, Cross, Error, Scroll)
│   ├── molecules/      # Combinations of atoms
│   ├── organisms/      # Complex components (Autocomplete)
│   └── templates/      # Page-level layouts
├── lib/                # Utility functions and helpers
└── tailwind.css        # Global styles
```

## 🧩 Components

### Atoms
- **Button** - Customizable button component
- **Cross** - Close/dismiss icon component
- **Error** - Error display component (text)
- **Scroll** - Image of a scroll container component

### Organisms
- **Autocomplete** - Searchable autocomplete/combobox component

### Templates
 - **Collapsible** - A collapsible/accordion component
 - **Container** - A container component with 3 layout options: 'vertical', 'horizontal', 'stacked'
 - **Stack** - A stack component which automatically stack childrens
 - **DesignScroll** - A component wich stacks atom Scroll and a title

## 🛠️ Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm storybook` | Start Storybook dev server |
| `pnpm build-storybook` | Build static Storybook |
| `pnpm test` | Run tests |

## 📝 Contributing

This project uses conventional commits with commitlint. Make sure your commits follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

## 📄 License

ISC © snicolas
