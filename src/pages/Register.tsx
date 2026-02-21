import { useState } from 'react';
import {
    Box,
    Typography,
    TextField,
    Button,
    Link,
    InputAdornment,
    IconButton,
    Stack,
    CircularProgress,
    Alert
} from '@mui/material';
import {
    EmailOutlined,
    LockOutlined,
    Visibility,
    VisibilityOff,
    Medication as MedIcon,
    PhoneOutlined,
    StorefrontOutlined
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpOutline } from '@mui/icons-material';

export default function Register() {
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [storeName, setStoreName] = useState('');
    const [email, setEmail] = useState('');
    const [contactNumber, setContactNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        if (!storeName || !email || !contactNumber || !password || !confirmPassword) {
            setError('Please fill in all fields.');
            return;
        }
        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        setError(null);
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            navigate('/login');
        }, 2000);
    };

    return (
        <Box sx={{
            height: '100dvh',
            display: 'flex',
            flexDirection: { xs: 'column', lg: 'row' },
            overflowY: 'auto',
            overflowX: 'hidden',
            bgcolor: '#f8fafc',
            position: 'relative',
            '&::before': {
                content: '""',
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '100vh',
                background: {
                    xs: 'radial-gradient(circle at top, rgba(20, 184, 166, 0.15), transparent 60%)',
                    lg: 'none'
                },
                pointerEvents: 'none',
                zIndex: 0
            }
        }}>
            {/* Mobile-Only Decorative Blob */}
            <Box sx={{
                display: { xs: 'block', lg: 'none' },
                position: 'fixed',
                bottom: '-10%',
                right: '-10%',
                width: '300px',
                height: '300px',
                background: 'radial-gradient(circle, rgba(20, 184, 166, 0.1) 0%, transparent 70%)',
                filter: 'blur(60px)',
                zIndex: 0,
                pointerEvents: 'none'
            }} />

            {/* 1️⃣ LEFT SIDE - BRANDING / VISUAL AREA (60%) */}
            <Box sx={{
                width: { xs: '100%', lg: '60%' },
                height: { xs: 'auto', lg: '100%' },
                minHeight: { xs: '300px', lg: '100vh' },
                position: 'relative',
                display: { xs: 'none', lg: 'flex' },
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: { xs: 'center', lg: 'flex-start' },
                p: { xs: 4, lg: 10 },
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #0f766e 0%, #065f46 100%)',
            }}>
                <Box sx={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    opacity: 0.2,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
                }} />

                <motion.div
                    animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
                    style={{
                        position: 'absolute', top: '10%', left: '10%',
                        width: '400px', height: '400px',
                        background: 'radial-gradient(circle, rgba(20, 184, 166, 0.2) 0%, rgba(20, 184, 166, 0) 70%)',
                        borderRadius: '50%', filter: 'blur(80px)', zIndex: 1
                    }}
                />

                <Box sx={{ position: 'relative', zIndex: 2, maxWidth: '720px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 8 }}>
                            <Box sx={{
                                width: 44, height: 44,
                                borderRadius: '12px',
                                bgcolor: 'rgba(255,255,255,0.15)',
                                backdropFilter: 'blur(10px)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '1px solid rgba(255,255,255,0.2)'
                            }}>
                                <MedIcon sx={{ color: '#fff', fontSize: 24 }} />
                            </Box>
                            <Typography variant="h5" sx={{ fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
                                MedTrack
                            </Typography>
                        </Stack>

                        <Typography variant="h2" sx={{
                            fontSize: { xs: '32px', lg: '56px' },
                            fontWeight: 700,
                            lineHeight: 1.1,
                            color: '#fff',
                            mb: 3,
                            letterSpacing: '-0.03em'
                        }}>
                            Elevate Your Pharmacy Operations.
                        </Typography>

                        <Typography sx={{
                            fontSize: '20px',
                            color: 'rgba(255,255,255,0.85)',
                            mb: 10,
                            lineHeight: 1.6,
                            maxWidth: '600px',
                            fontWeight: 400
                        }}>
                            Join the community of modern pharmacies optimizing their workflow with MedTrack.
                        </Typography>
                    </motion.div>
                </Box>
            </Box>

            {/* 2️⃣ RIGHT SIDE - AUTHENTICATION SECTION */}
            <Box sx={{
                width: { xs: '100%', lg: '40%' },
                minHeight: { xs: '100dvh', lg: '100vh' },
                display: 'flex',
                flexDirection: 'column',
                bgcolor: { xs: 'transparent', lg: '#FFFFFF' },
                zIndex: 1,
                position: 'relative',
                borderLeft: { lg: '1px solid #f1f5f9' },
                boxShadow: { lg: '-20px 0 60px rgba(0,0,0,0.02)' },
            }}>
                {/* MOBILE TOP BAR */}
                <Box sx={{
                    display: { xs: 'flex', lg: 'none' },
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    px: { xs: 2.5, sm: 3 },
                    py: 2,
                    zIndex: 10
                }}>
                    <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box sx={{
                            width: 32, height: 32,
                            borderRadius: '8px',
                            bgcolor: '#0f766e',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(15, 118, 110, 0.2)'
                        }}>
                            <MedIcon sx={{ color: '#fff', fontSize: 18 }} />
                        </Box>
                        <Typography sx={{ fontWeight: 700, color: '#0f172a', fontSize: '16px', letterSpacing: '-0.01em' }}>
                            MedTrack
                        </Typography>
                    </Stack>
                    <IconButton size="small" sx={{ color: '#64748b', bgcolor: 'rgba(255,255,255,0.5)', backdropFilter: 'blur(4px)' }}>
                        <HelpOutline sx={{ fontSize: 20 }} />
                    </IconButton>
                </Box>

                <Box sx={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    px: { xs: 0, lg: 0 },
                    py: { xs: 3, lg: 0 }
                }}>
                    <Box component={motion.div}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        sx={{
                            width: '100%',
                            maxWidth: { xs: '100%', lg: '540px' }
                        }}
                    >
                        {/* Title Section */}
                        <Box sx={{ mb: 3, textAlign: 'left', px: { xs: 2.5, lg: 6 } }}>
                            <Typography sx={{
                                fontSize: { xs: '24px', lg: '32px' },
                                fontWeight: 800,
                                color: '#0f172a',
                                mb: 1,
                                letterSpacing: '-0.04em',
                                lineHeight: 1.2
                            }}>
                                Create account
                            </Typography>
                            <Typography sx={{ fontSize: '14px', color: '#64748b', fontWeight: 400 }}>
                                Start managing your store with precision.
                            </Typography>
                        </Box>

                        <Box sx={{
                            bgcolor: 'transparent',
                            backdropFilter: 'none',
                            borderRadius: '0',
                            p: { xs: 2.5, lg: 6 },
                            boxShadow: 'none',
                            border: 'none',
                        }}>

                            <AnimatePresence mode="wait">
                                {error && (
                                    <Box component={motion.div}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        sx={{ mb: 4, overflow: 'hidden' }}
                                    >
                                        <Alert severity="error" sx={{ borderRadius: '12px', fontSize: '13px' }}>
                                            {error}
                                        </Alert>
                                    </Box>
                                )}
                            </AnimatePresence>

                            <form onSubmit={handleRegister}>
                                <Stack spacing={2.5}>
                                    <TextField
                                        fullWidth
                                        label="Name of the store"
                                        placeholder="Elite Pharmacy"
                                        value={storeName}
                                        onChange={(e) => setStoreName(e.target.value)}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <StorefrontOutlined sx={{ fontSize: 18, color: '#94a3b8' }} />
                                                    </InputAdornment>
                                                ),
                                            }
                                        }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                height: 52,
                                                borderRadius: '14px',
                                                bgcolor: '#f8fafc',
                                                transition: 'all 0.2s ease',
                                                '& fieldset': {
                                                    borderColor: '#e2e8f0',
                                                    transition: 'all 0.2s ease',
                                                    boxShadow: 'none',
                                                },
                                                '&:hover fieldset': {
                                                    borderColor: '#cbd5e1',
                                                    boxShadow: 'none',
                                                },
                                                '&.Mui-focused': {
                                                    bgcolor: '#fff',
                                                    '& fieldset': {
                                                        borderColor: '#14b8a6',
                                                        borderWidth: '2px',
                                                        boxShadow: 'none',
                                                    }
                                                }
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#64748b',
                                                fontSize: '14px',
                                                '&.Mui-focused': { color: '#0f766e' }
                                            }
                                        }}
                                    />

                                    <TextField
                                        fullWidth
                                        label="Email Address"
                                        placeholder="admin@store.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <EmailOutlined sx={{ fontSize: 18, color: '#94a3b8' }} />
                                                    </InputAdornment>
                                                ),
                                            }
                                        }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                height: 52,
                                                borderRadius: '14px',
                                                bgcolor: '#f8fafc',
                                                transition: 'all 0.2s ease',
                                                '& fieldset': {
                                                    borderColor: '#e2e8f0',
                                                    transition: 'all 0.2s ease',
                                                    boxShadow: 'none',
                                                },
                                                '&:hover fieldset': {
                                                    borderColor: '#cbd5e1',
                                                    boxShadow: 'none',
                                                },
                                                '&.Mui-focused': {
                                                    bgcolor: '#fff',
                                                    '& fieldset': {
                                                        borderColor: '#14b8a6',
                                                        borderWidth: '2px',
                                                        boxShadow: 'none',
                                                    }
                                                }
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#64748b',
                                                fontSize: '14px',
                                                '&.Mui-focused': { color: '#0f766e' }
                                            }
                                        }}
                                    />

                                    <TextField
                                        fullWidth
                                        label="Contact Number"
                                        placeholder="+1 (555) 000-0000"
                                        value={contactNumber}
                                        onChange={(e) => setContactNumber(e.target.value)}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <PhoneOutlined sx={{ fontSize: 18, color: '#94a3b8' }} />
                                                    </InputAdornment>
                                                ),
                                            }
                                        }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                height: 52,
                                                borderRadius: '14px',
                                                bgcolor: '#f8fafc',
                                                transition: 'all 0.2s ease',
                                                '& fieldset': {
                                                    borderColor: '#e2e8f0',
                                                    transition: 'all 0.2s ease',
                                                    boxShadow: 'none',
                                                },
                                                '&:hover fieldset': {
                                                    borderColor: '#cbd5e1',
                                                    boxShadow: 'none',
                                                },
                                                '&.Mui-focused': {
                                                    bgcolor: '#fff',
                                                    '& fieldset': {
                                                        borderColor: '#14b8a6',
                                                        borderWidth: '2px',
                                                        boxShadow: 'none',
                                                    }
                                                }
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#64748b',
                                                fontSize: '14px',
                                                '&.Mui-focused': { color: '#0f766e' }
                                            }
                                        }}
                                    />

                                    <TextField
                                        fullWidth
                                        label="Password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <LockOutlined sx={{ fontSize: 18, color: '#94a3b8' }} />
                                                    </InputAdornment>
                                                ),
                                                endAdornment: (
                                                    <InputAdornment position="end" sx={{ mr: -0.5 }}>
                                                        <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ width: 40, height: 40 }}>
                                                            {showPassword ? <VisibilityOff sx={{ fontSize: 18 }} /> : <Visibility sx={{ fontSize: 18 }} />}
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            }
                                        }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                height: 52,
                                                borderRadius: '14px',
                                                bgcolor: '#f8fafc',
                                                transition: 'all 0.2s ease',
                                                '& fieldset': {
                                                    borderColor: '#e2e8f0',
                                                    transition: 'all 0.2s ease',
                                                    boxShadow: 'none',
                                                },
                                                '&:hover fieldset': {
                                                    borderColor: '#cbd5e1',
                                                    boxShadow: 'none',
                                                },
                                                '&.Mui-focused': {
                                                    bgcolor: '#fff',
                                                    '& fieldset': {
                                                        borderColor: '#14b8a6',
                                                        borderWidth: '2px',
                                                        boxShadow: 'none',
                                                    }
                                                }
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#64748b',
                                                fontSize: '14px',
                                                '&.Mui-focused': { color: '#0f766e' }
                                            }
                                        }}
                                    />

                                    <TextField
                                        fullWidth
                                        label="Confirm Password"
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        slotProps={{
                                            input: {
                                                startAdornment: (
                                                    <InputAdornment position="start">
                                                        <LockOutlined sx={{ fontSize: 18, color: '#94a3b8' }} />
                                                    </InputAdornment>
                                                ),
                                            }
                                        }}
                                        sx={{
                                            '& .MuiOutlinedInput-root': {
                                                height: 52,
                                                borderRadius: '14px',
                                                bgcolor: '#f8fafc',
                                                transition: 'all 0.2s ease',
                                                '& fieldset': {
                                                    borderColor: '#e2e8f0',
                                                    transition: 'all 0.2s ease',
                                                    boxShadow: 'none',
                                                },
                                                '&:hover fieldset': {
                                                    borderColor: '#cbd5e1',
                                                    boxShadow: 'none',
                                                },
                                                '&.Mui-focused': {
                                                    bgcolor: '#fff',
                                                    '& fieldset': {
                                                        borderColor: '#14b8a6',
                                                        borderWidth: '2px',
                                                        boxShadow: 'none',
                                                    }
                                                }
                                            },
                                            '& .MuiInputLabel-root': {
                                                color: '#64748b',
                                                fontSize: '14px',
                                                '&.Mui-focused': { color: '#0f766e' }
                                            }
                                        }}
                                    />

                                    <Box sx={{ pt: 1 }}>
                                        <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
                                            <Button
                                                fullWidth
                                                type="submit"
                                                variant="contained"
                                                disabled={isLoading}
                                                sx={{
                                                    height: 52,
                                                    borderRadius: '14px',
                                                    background: 'linear-gradient(135deg, #0f766e 0%, #14b8a6 100%)',
                                                    fontSize: '16px',
                                                    fontWeight: 600,
                                                    textTransform: 'none',
                                                    letterSpacing: '0.01em',
                                                    boxShadow: '0 14px 30px rgba(20, 184, 166, 0.28)',
                                                    '&:hover': {
                                                        background: 'linear-gradient(135deg, #0d9488 0%, #065f46 100%)',
                                                        boxShadow: '0 18px 35px rgba(20, 184, 166, 0.35)',
                                                    }
                                                }}
                                            >
                                                {isLoading ? <CircularProgress size={22} sx={{ color: '#fff' }} /> : 'Create Account'}
                                            </Button>
                                        </motion.div>
                                    </Box>

                                    {/* Trust Indicators */}
                                    <Stack direction="row" spacing={1.5} justifyContent="center" sx={{ mt: 1 }}>
                                        <Box sx={{ px: 1.5, py: 0.75, borderRadius: '999px', bgcolor: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                                            <Typography sx={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>HIPAA Ready</Typography>
                                        </Box>
                                        <Box sx={{ px: 1.5, py: 0.75, borderRadius: '999px', bgcolor: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                                            <Typography sx={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>Encrypted</Typography>
                                        </Box>
                                    </Stack>
                                </Stack>
                            </form>

                            <Typography sx={{ mt: 4, textAlign: 'center', fontSize: '13px', color: '#64748b', pb: { xs: 4, lg: 0 } }}>
                                Already have an account?{' '}
                                <Link
                                    onClick={() => navigate('/login')}
                                    sx={{
                                        cursor: 'pointer',
                                        color: '#0f766e',
                                        fontWeight: 700,
                                        textDecoration: 'none',
                                        '&:hover': { textDecoration: 'underline' }
                                    }}
                                >
                                    Sign in
                                </Link>
                            </Typography>
                        </Box>
                    </Box>

                    {/* Footer Copyright */}
                    <Typography sx={{
                        position: 'absolute',
                        bottom: 24,
                        fontSize: '12px',
                        color: '#94a3b8',
                        display: { xs: 'none', md: 'block' }
                    }}>
                        © 2026 MedTrack Systems. All rights reserved. Professional Pharmacy OS.
                    </Typography>
                </Box>
            </Box>
        </Box>
    );
}
