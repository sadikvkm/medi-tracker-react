import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Box,
    Container,
    Typography,
    InputBase, // Cleaner than TextField
    IconButton,
    Paper,
    Button,
    Stack,
    CircularProgress,
    AppBar,
    Toolbar,
    useTheme,
    alpha,
    Divider,
    Grid,
    Chip,
    Fade,
} from '@mui/material';
import {
    KeyboardArrowDown as ChevronDown,
    Close as CloseIcon,
    MyLocation as GPSIcon,
    Search as SearchIcon,
    Medication as MedIcon, // Brand Logo
    VerifiedUser as VerifiedIcon,
    LocalShipping as DeliveryIcon,
    AccessTime as ClockIcon,
    ArrowForward as ArrowRight,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data
const MOCK_RESULTS = [
    { id: '1', name: 'LifeCare Pharmacy', area: 'Downtown Dubai', distance: '1.2 km', stock: true, price: 15.50, open24: true },
    { id: '2', name: 'Aster Pharmacy', area: 'Business Bay', distance: '2.4 km', stock: true, price: 15.50, open24: false },
    { id: '3', name: 'BinSina Wellness', area: 'City Walk', distance: '3.1 km', stock: false, price: 16.00, open24: true },
    { id: '4', name: 'Waitrose Health', area: 'Dubai Mall', distance: '2.1 km', stock: true, price: 15.25, open24: true },
];

export default function Home() {
    const theme = useTheme();
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);

    const [searchValue, setSearchValue] = useState('');
    const [locationValue] = useState('Dubai Marina');
    const [isLoading, setIsLoading] = useState(false);
    const [hasSearched, setHasSearched] = useState(false);
    const [results, setResults] = useState<any[]>([]);

    const handleSearch = () => {
        if (!searchValue) return;
        setIsLoading(true);
        setHasSearched(true);

        // Simulate API
        setTimeout(() => {
            setResults(MOCK_RESULTS);
            setIsLoading(false);
        }, 800);
    };

    const clearSearch = () => {
        setSearchValue('');
        setHasSearched(false);
        setResults([]);
    };

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const scrollTop = e.currentTarget.scrollTop;
        if (scrollTop > 20) {
            setIsScrolled(true);
        } else {
            setIsScrolled(false);
        }
    };

    return (
        <Box
            onScroll={handleScroll}
            sx={{ height: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', overflowY: { xs: 'auto', md: 'hidden' }, overflowX: 'hidden' }}
        >

            {/* 0) Premium Background Layer */}
            <div className="ambient-blobs" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            {/* 1) Glass Header (64-72px) */}
            <AppBar
                position="fixed"
                elevation={0}
                sx={{
                    height: 72,
                    bgcolor: isScrolled || hasSearched ? 'rgba(255,255,255,0.85)' : 'transparent',
                    backdropFilter: isScrolled || hasSearched ? 'blur(12px)' : 'none',
                    borderBottom: isScrolled || hasSearched ? `1px solid ${alpha(theme.palette.divider, 0.5)}` : 'none',
                    transition: 'all 0.3s ease',
                    zIndex: 1200,
                    justifyContent: 'center'
                }}
            >
                <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 } }}>
                    <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
                        {/* Left: Brand Identity */}
                        <Stack direction="row" spacing={1.5} alignItems="center" sx={{ cursor: 'pointer' }} onClick={clearSearch}>
                            <Box sx={{
                                width: 40, height: 40,
                                borderRadius: '10px',
                                bgcolor: 'primary.main',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                boxShadow: `0 4px 10px ${alpha(theme.palette.primary.main, 0.4)}`
                            }}>
                                <MedIcon sx={{ color: '#fff', fontSize: 24 }} />
                            </Box>
                            <Box sx={{ lineHeight: 1 }}>
                                <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.02em', color: 'text.primary', lineHeight: 1 }}>
                                    MedTrack
                                </Typography>
                                <Stack direction="row" spacing={0.5} alignItems="center">
                                    <VerifiedIcon sx={{ fontSize: 10, color: 'primary.main' }} />
                                    <Typography variant="caption" sx={{ fontSize: '10px', fontWeight: 600, color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Verified</Typography>
                                </Stack>
                            </Box>
                        </Stack>

                        {/* Right: User Controls */}
                        <Stack direction="row" spacing={2.5} alignItems="center">
                            <Button
                                variant="text"
                                onClick={() => navigate('/login')}
                                sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.95rem' }}
                            >
                                Login
                            </Button>
                        </Stack>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* 2) Main Layout - Centered Hero or Top-Aligned Results */}
            <Box sx={{
                flexGrow: 1,
                pt: hasSearched ? 14 : { xs: 12, md: 0 }, // Mobile: safe top space
                pb: { xs: 8, md: 0 }, // Mobile: scroll padding
                display: 'flex',
                flexDirection: 'column',
                justifyContent: hasSearched ? 'flex-start' : 'center', // Center on all devices
                transition: 'all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)',
                position: 'relative',
                zIndex: 1
            }}>

                {/* HERO CONTAINER */}
                <Container maxWidth="lg" sx={{ position: 'relative', px: { xs: 2, md: 4 } }}>
                    <AnimatePresence mode='wait'>
                        {!hasSearched && (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20, height: 0 }}
                                transition={{ duration: 0.5 }}
                                style={{ textAlign: 'center', marginBottom: '40px' }}
                            >
                                <Typography variant="h1" gutterBottom sx={{ mb: 2, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                                    Find medicine, <Box component="span" sx={{ color: 'primary.main' }}>instantly.</Box>
                                </Typography>
                                <Typography variant="h6" sx={{ mb: { xs: 3, md: 4 }, maxWidth: 520, mx: 'auto', fontSize: { xs: '1rem', md: '1.25rem' } }}>
                                    Locate verified pharmacies with real-time stock near you. <br /> No more calls, no more waiting.
                                </Typography>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* SEARCH CARD (HERO COMPONENT) */}
                    <motion.div layout transition={{ type: "spring", stiffness: 300, damping: 30 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: 1,
                                display: 'flex',
                                alignItems: 'center',
                                width: '100%',
                                maxWidth: hasSearched ? 1400 : 840,
                                mx: 'auto',
                                borderRadius: '20px', // Large rounded
                                bgcolor: 'rgba(255,255,255,0.9)',
                                backdropFilter: 'blur(20px)',
                                border: `1px solid ${alpha(theme.palette.divider, 0.8)}`,
                                boxShadow: hasSearched ? theme.shadows[2] : theme.shadows[4], // Deep shadow when hero
                                flexDirection: { xs: 'column', md: 'row' }, // Stack on mobile
                                gap: { xs: 1, md: 0 }
                            }}
                        >
                            {/* Input 1: Medicine */}
                            <Box sx={{ flex: 1.2, display: 'flex', alignItems: 'center', px: 1.5, height: { xs: 56, md: 'auto' }, width: '100%' }}>
                                <SearchIcon sx={{ color: 'primary.main', mr: 2, fontSize: 24 }} />
                                <Box sx={{ width: '100%' }}>
                                    <Typography variant="caption" sx={{ display: 'block', mb: 0.5 }}>Medicine Name</Typography>
                                    <InputBase
                                        fullWidth
                                        placeholder="e.g. Panadol Extra"
                                        value={searchValue}
                                        onChange={(e) => setSearchValue(e.target.value)}
                                        sx={{ fontSize: '1rem', fontWeight: 600, color: 'text.primary' }}
                                    />
                                </Box>
                                {searchValue && <IconButton size="small" onClick={() => setSearchValue('')}><CloseIcon fontSize="small" /></IconButton>}
                            </Box>

                            <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' }, height: 32, alignSelf: 'center', mx: 1 }} />

                            {/* Input 2: Location */}
                            <Box sx={{ flex: 0.8, display: 'flex', alignItems: 'center', px: 1.5, py: 0.8, height: { xs: 56, md: 'auto' }, width: '100%', cursor: 'pointer', '&:hover': { bgcolor: 'action.hover', borderRadius: 3 } }}>
                                <Box sx={{ mr: 2, p: 0.8, bgcolor: alpha(theme.palette.primary.main, 0.1), borderRadius: '10px', color: 'primary.main', display: 'flex' }}>
                                    {/** Pin Icon wasn't exported correctly in previous turn, simulating with simple one or from available set. Using GPSIcon as placeholder or Box */}
                                    <GPSIcon sx={{ fontSize: 20 }} />
                                </Box>
                                <Box sx={{ width: '100%' }}>
                                    <Typography variant="caption" sx={{ display: 'block', mb: 0.5, color: 'text.secondary' }}>Location</Typography>
                                    <Typography variant="body2" sx={{ fontWeight: 700, fontSize: '15px' }}>{locationValue}</Typography>
                                </Box>
                                <ChevronDown sx={{ color: 'text.disabled', fontSize: 20 }} />
                            </Box>

                            {/* Action Button */}
                            <Box sx={{ p: 0.5, width: { xs: '100%', md: 'auto' } }}>
                                <Button
                                    variant="contained"
                                    size="large"
                                    fullWidth={true} // Full width mobile
                                    onClick={handleSearch}
                                    disabled={isLoading}
                                    sx={{
                                        minWidth: 120,
                                        height: 48,
                                        fontSize: '0.95rem',
                                        boxShadow: `0 8px 20px -4px ${alpha(theme.palette.primary.main, 0.5)}`
                                    }}
                                >
                                    {isLoading ? <CircularProgress size={24} color="inherit" /> : 'Search'}
                                </Button>
                            </Box>
                        </Paper>

                        {/* TRUST STRIP */}
                        {!hasSearched && (
                            <Fade in={true} timeout={1000}>
                                <Box sx={{
                                    mt: { xs: 4, md: 6 },
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    justifyContent: 'center',
                                    gap: { xs: 1, md: 3 },
                                    opacity: 0.9,
                                    px: 2
                                }}>
                                    {[
                                        { icon: <VerifiedIcon sx={{ fontSize: 18 }} />, label: 'Verified Pharmacies' },
                                        { icon: <ClockIcon sx={{ fontSize: 18 }} />, label: 'Real-time Inventory' },
                                        { icon: <DeliveryIcon sx={{ fontSize: 18 }} />, label: 'Fast Delivery' }
                                    ].map((feature, idx) => (
                                        <Paper
                                            key={idx}
                                            elevation={0}
                                            sx={{
                                                py: 1, px: 2,
                                                bgcolor: 'rgba(255,255,255,0.5)',
                                                backdropFilter: 'blur(8px)',
                                                borderRadius: '50px', // Pill shape
                                                border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 1.5,
                                                transition: 'transform 0.2s',
                                                '&:hover': { transform: 'translateY(-2px)', bgcolor: 'rgba(255,255,255,0.8)' }
                                            }}
                                        >
                                            <Box sx={{ color: 'primary.main', display: 'flex' }}>{feature.icon}</Box>
                                            <Typography variant="caption" sx={{ fontWeight: 600, color: 'text.secondary', fontSize: { xs: '0.75rem', md: '0.85rem' } }}>
                                                {feature.label}
                                            </Typography>
                                        </Paper>
                                    ))}
                                </Box>
                            </Fade>
                        )}
                    </motion.div>
                </Container>

                {/* RESULTS LIST AREA */}
                <AnimatePresence>
                    {hasSearched && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.4 }}
                            style={{ flexGrow: 1, overflow: 'hidden', marginTop: '24px' }}
                        >
                            <Container maxWidth="lg" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                                <Grid container spacing={3} sx={{ height: '100%' }}>
                                    {/* Left: Filters Panel */}
                                    <Grid size={{ xs: 12, md: 3 }} sx={{ display: { xs: 'none', md: 'block' } }}>
                                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 700, fontSize: '1rem' }}>Filters</Typography>
                                        <Stack spacing={1.5}>
                                            {['In Stock Only', 'Open 24/7', 'Home Delivery'].map((label) => (
                                                <Paper key={label} sx={{ p: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                                                    <Typography variant="body2">{label}</Typography>
                                                    <Box sx={{ width: 16, height: 16, borderRadius: '4px', border: `2px solid ${theme.palette.divider}` }} />
                                                </Paper>
                                            ))}
                                        </Stack>
                                    </Grid>

                                    {/* Right: Results Feed */}
                                    <Grid size={{ xs: 12, md: 9 }} sx={{ height: '100%', overflowY: 'auto', pb: 4 }} className="thin-scroll">
                                        <Stack spacing={2}>
                                            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>Found {results.length} results near <b>{locationValue}</b></Typography>

                                            {results.map((item, index) => (
                                                <motion.div
                                                    key={item.id}
                                                    initial={{ y: 20, opacity: 0 }}
                                                    animate={{ y: 0, opacity: 1 }}
                                                    transition={{ delay: index * 0.1 }}
                                                >
                                                    <Paper sx={{
                                                        p: 2,
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 2.5,
                                                        transition: 'all 0.2s ease',
                                                        cursor: 'pointer',
                                                        '&:hover': { transform: 'translateY(-2px)', borderColor: 'primary.main', boxShadow: theme.shadows[2] }
                                                    }}>
                                                        {/* Icon Block */}
                                                        <Box sx={{
                                                            minWidth: 56, height: 56,
                                                            bgcolor: alpha(theme.palette.primary.main, 0.05),
                                                            color: 'primary.main',
                                                            borderRadius: '12px',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                        }}>
                                                            <MedIcon fontSize="large" />
                                                        </Box>

                                                        {/* Content */}
                                                        <Box sx={{ flexGrow: 1 }}>
                                                            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                                                                <Typography variant="h6" sx={{ fontSize: '1.1rem', fontWeight: 700 }}>{item.name}</Typography>
                                                                {item.open24 && <Chip size="small" label="24/7" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 700, bgcolor: 'secondary.main', color: '#fff' }} />}
                                                            </Stack>
                                                            <Typography variant="body2" color="text.secondary">{item.area} • {item.distance}</Typography>
                                                        </Box>

                                                        {/* Action */}
                                                        <Box sx={{ textAlign: 'right' }}>
                                                            <Typography variant="h6" color="primary.dark" sx={{ fontWeight: 800 }}>AED {item.price.toFixed(2)}</Typography>
                                                            <Button endIcon={<ArrowRight />} size="small" sx={{ mt: 1 }}>View details</Button>
                                                        </Box>
                                                    </Paper>
                                                </motion.div>
                                            ))}
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </Container>
                        </motion.div>
                    )}
                </AnimatePresence>

            </Box>
        </Box>
    );
}
