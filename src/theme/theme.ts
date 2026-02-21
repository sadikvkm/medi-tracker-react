import { createTheme, alpha } from '@mui/material/styles';

/**
 * MedTrack 3.0: Premium Health-Tech SaaS Theme
 * Design Tokens for high-end, trustworthy aesthetic.
 */

// 1. Color Palette
const palette = {
    primary: {
        main: '#0F766E', // Deep Teal (Emerald 700) - Sophisticated, not neon
        light: '#14B8A6', // Emerald 500
        dark: '#0D9488',  // Emerald 600
        contrastText: '#FFFFFF',
    },
    secondary: {
        main: '#334155', // Slate 700
        light: '#64748B', // Slate 500
        contrastText: '#FFFFFF',
    },
    text: {
        primary: '#0F172A', // Slate 900 - Near Black
        secondary: '#475569', // Slate 600 - Readable Gray
        disabled: '#94A3B8', // Slate 400
    },
    background: {
        default: '#F8FAFC', // Slate 50 - Near White
        paper: '#FFFFFF',
    },
    divider: '#E2E8F0', // Slate 200
    success: { main: '#10B981', light: '#34D399' },
    error: { main: '#EF4444' },
    warning: { main: '#F59E0B' },
};

// 2. Shadows (Soft Depth)
const shadows = [
    'none',
    '0px 1px 2px rgba(15, 23, 42, 0.05)', // 1: Subtle card border
    '0px 4px 6px -1px rgba(15, 23, 42, 0.05), 0px 2px 4px -1px rgba(15, 23, 42, 0.03)', // 2: Hover
    '0px 10px 15px -3px rgba(15, 23, 42, 0.05), 0px 4px 6px -2px rgba(15, 23, 42, 0.03)', // 3: Dropdown/Modal
    '0px 20px 25px -5px rgba(15, 23, 42, 0.05), 0px 10px 10px -5px rgba(15, 23, 42, 0.02)', // 4: Hero Search
    // ... rest standard
    ...Array(20).fill('none') // Fill rest to avoid errors, though we mostly use SX
] as any;

export const theme = createTheme({
    palette,
    shadows,
    shape: {
        borderRadius: 16, // Default for cards
    },
    typography: {
        fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
        h1: {
            fontSize: '3.5rem', // ~56px
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.025em',
            color: palette.text.primary,
            '@media (max-width:900px)': { fontSize: '2.5rem' },
        },
        h2: {
            fontSize: '2.5rem',
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: '-0.025em',
        },
        h6: {
            fontSize: '1.125rem', // 18px
            fontWeight: 500,
            lineHeight: 1.6,
            color: palette.text.secondary,
        },
        body1: {
            fontSize: '1rem',
            lineHeight: 1.5,
            color: palette.text.secondary,
        },
        body2: {
            fontSize: '0.875rem',
            fontWeight: 500,
        },
        button: {
            textTransform: 'none',
            fontWeight: 600,
            letterSpacing: '-0.01em',
        },
        caption: {
            fontSize: '0.75rem',
            fontWeight: 500,
            color: palette.text.disabled,
        }
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                body: {
                    backgroundColor: palette.background.default,
                    color: palette.text.primary,
                }
            }
        },
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 12, // Slightly tighter than cards
                    padding: '10px 24px',
                    boxShadow: 'none',
                    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        transform: 'translateY(-1px)',
                        boxShadow: shadows[2],
                    },
                },
                containedPrimary: {
                    backgroundColor: palette.primary.main,
                    '&:hover': {
                        backgroundColor: palette.primary.dark,
                    }
                },
                sizeLarge: {
                    padding: '12px 32px',
                    fontSize: '1rem',
                    height: '56px',
                }
            }
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none', // Remove default MUI overlay
                },
                elevation1: {
                    boxShadow: shadows[1],
                    border: `1px solid ${alpha(palette.divider, 0.6)}`,
                },
                rounded: {
                    borderRadius: 20, // 20px for larger cards per prompt (18-22px range)
                }
            }
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    '& .MuiOutlinedInput-root': {
                        borderRadius: 12,
                        '& fieldset': {
                            borderColor: palette.divider,
                        },
                        '&:hover fieldset': {
                            borderColor: palette.primary.light,
                        },
                        '&.Mui-focused fieldset': {
                            borderColor: palette.primary.main,
                            boxShadow: `0 0 0 4px ${alpha(palette.primary.main, 0.1)}`, // Focus Ring
                        }
                    }
                }
            }
        }
    }
});
