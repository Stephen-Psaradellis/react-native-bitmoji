# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React Native Bitmoji is an avatar creator app built with Expo that renders customizable SVG avatars. Users can customize facial features, hair, accessories, and clothing through an interactive editor UI.

## Development Commands

```bash
npm start          # Start Expo dev server
npm run android    # Start on Android
npm run ios        # Start on iOS
npm run web        # Start on web
```

## Architecture

### Avatar System (`src/avatar/`)

The avatar is built as a layered SVG composition with strict z-order:
1. Background
2. Hair behind (long hair styles only)
3. Clothing/body
4. Face (head, ears, neck)
5. Nose
6. Mouth
7. Eyes
8. Eyebrows
9. Facial hair
10. Hair (top/front)
11. Accessories

**Key files:**
- `types.ts` - All enums (HairStyle, EyeStyle, etc.), color palettes (SKIN_TONES, HAIR_COLORS, etc.), and `AvatarConfig` interface
- `Avatar.tsx` - Main SVG renderer that composes parts in correct layer order
- `parts/` - Individual SVG components (Face, Eyes, Hair, etc.) that render based on style enums
- `hooks/useAvatarEditor.ts` - Central state management with undo/redo history
- `storage.ts` - AsyncStorage persistence for avatar configs

### Editor UI (`src/avatar/editor/`)

- `CategoryTabs.tsx` - Main category navigation (Face, Hair, Eyes, etc.)
- `OptionGrid.tsx` - Grid of style options within a subcategory
- `ColorPicker.tsx` - Color selection swatches
- `PreviewPanel.tsx` - Live avatar preview with action buttons

### Configuration Flow

`AvatarConfig` is the central data structure passed through the app:
- `useAvatarEditor` hook manages the config state with history
- Changes flow: OptionGrid/ColorPicker -> updateConfig() -> Avatar component re-renders
- Persistence uses AsyncStorage with keys prefixed `@avatar/`

## Key Patterns

- **SVG Parts**: Each facial feature has a component that switches on its style enum to render appropriate SVG paths
- **Color System**: Predefined palettes in `types.ts` (SKIN_TONES, HAIR_COLORS, etc.) include shadows/highlights for depth
- **Dark Mode**: Uses `useColorScheme()` with theme constants from `src/constants/theme.ts`
