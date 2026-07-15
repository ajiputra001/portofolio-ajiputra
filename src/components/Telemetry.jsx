import React, { useState, useEffect, useRef } from 'react';

const Telemetry = () => {
    const [lines, setLines] = useState([]);
    const [stats, setStats] = useState(null);
    const terminalEndRef = useRef(null);

    // Live telemetry states
    const [uptime, setUptime] = useState(0);
    const [cpu, setCpu] = useState(0);
    const [ram, setRam] = useState(0);

    const getOS = () => {
        const userAgent = window.navigator.userAgent;
        const platform = window.navigator.platform;
        const macosPlatforms = ['Macintosh', 'MacIntel', 'MacPPC', 'Mac68K'];
        const windowsPlatforms = ['Win32', 'Win64', 'Windows', 'wihOS'];
        const iosPlatforms = ['iPhone', 'iPad', 'iPod'];
        
        if (macosPlatforms.indexOf(platform) !== -1) return 'macOS';
        if (iosPlatforms.indexOf(platform) !== -1) return 'iOS';
        if (windowsPlatforms.indexOf(platform) !== -1) return 'Windows';
        if (/Android/.test(userAgent)) return 'Android';
        if (/Linux/.test(platform)) return 'Linux';
        return 'Unknown OS';
    };

    const getBrowser = () => {
        const ua = navigator.userAgent;
        if (ua.indexOf("Firefox") > -1) return "Firefox";
        if (ua.indexOf("SamsungBrowser") > -1) return "Samsung Browser";
        if (ua.indexOf("Opera") > -1 || ua.indexOf("OPR") > -1) return "Opera";
        if (ua.indexOf("Trident") > -1) return "Internet Explorer";
        if (ua.indexOf("Edge") > -1 || ua.indexOf("Edg") > -1) return "Edge";
        if (ua.indexOf("Chrome") > -1) return "Chrome";
        if (ua.indexOf("Safari") > -1) return "Safari";
        return "Generic Browser";
    };

    const formatUptime = (seconds) => {
        if (seconds < 60) return `${seconds}s`;
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}m ${secs}s`;
    };

    useEffect(() => {
        const os = getOS();
        const resolution = `${window.screen.width}x${window.screen.height}`;
        const browser = getBrowser();
        const mockLatency = Math.floor(Math.random() * 30 + 10);

        const logSequence = [
            { text: '[sys] Establishing secure connection to ajiputradev.dev...', type: 'sys' },
            { text: '[sys] Connection established. Protocol: HTTPS / HTTP3.', type: 'sys' },
            { text: `[telemetry] Remote OS Detected: ${os}`, type: 'cyan' },
            { text: `[telemetry] Screen Resolution: ${resolution} (Viewport: ${window.innerWidth}x${window.innerHeight})`, type: 'cyan' },
            { text: `[telemetry] Engine Client: ${browser} (Agent Node)`, type: 'cyan' },
            { text: '[telemetry] Latency matrix: calculating...', type: 'sys' },
            { text: `[telemetry] Latency: ${mockLatency}ms (Direct Gateway Node)`, type: 'amber' },
            { text: '[db] Querying portfolio dataset index...', type: 'sys' },
            { text: '[db] Loaded: 10 Core Repositories found.', type: 'purple' },
            { text: '[db] Loaded: Core skills catalog (Vue3, Node.js, MikroTik, CyberSec, IoT).', type: 'purple' },
            { text: '[sys] Allocation of telemetry mainframe... [OK]', type: 'sys' },
            { text: '[!] SYSTEM ONLINE. Welcome, User.', type: 'amber', isGlitch: true },
            { text: 'Type Ctrl + K anywhere to open Command Palette.', type: 'cyan' }
        ];

        let lineIdx = 0;
        let isCancelled = false;

        const printLine = () => {
            if (isCancelled) return;
            if (lineIdx < logSequence.length) {
                const currentLine = logSequence[lineIdx];
                setLines(prev => [...prev, currentLine]);
                lineIdx++;
                const delay = currentLine.type === 'sys' ? 250 : 400;
                setTimeout(printLine, delay);
            } else {
                setStats(true);
            }
        };

        const firstDelay = setTimeout(printLine, 500);

        return () => {
            isCancelled = true;
            clearTimeout(firstDelay);
        };
    }, []);

    // Scroll to bottom on new lines
    useEffect(() => {
        if (terminalEndRef.current) {
            terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [lines, stats]);

    // Live telemetries updates
    useEffect(() => {
        if (!stats) return;

        const uptimeInterval = setInterval(() => {
            setUptime(prev => prev + 1);
        }, 1000);

        const fluctuateInterval = setInterval(() => {
            setCpu(Math.floor(Math.random() * 45 + 5));
            setRam((54.2 + (Math.random() * 2 - 1)).toFixed(1));
        }, 1500);

        return () => {
            clearInterval(uptimeInterval);
            clearInterval(fluctuateInterval);
        };
    }, [stats]);

    return (
        <div className="terminal-widget glass-card">
            <div class="terminal-header">
                <div class="terminal-dots">
                    <div class="terminal-dot red"></div>
                    <div class="terminal-dot yellow"></div>
                    <div class="terminal-dot green"></div>
                </div>
                <div class="terminal-title">telemetry_console.sh</div>
                <div style={{ width: '42px' }}></div>
            </div>
            
            <div class="terminal-body" id="terminal-content">
                {lines.map((line, idx) => (
                    <div 
                        key={idx} 
                        className={`terminal-line ${line.type} ${line.isGlitch ? 'glitch' : ''}`}
                        data-text={line.isGlitch ? line.text : undefined}
                    >
                        {line.text}
                    </div>
                ))}

                {stats && (
                    <div className="terminal-line sys" style={{ marginTop: '1rem', borderTop: '1px dashed var(--border-subtle)', paddingTop: '1rem' }}>
                        <div>--- LIVE TELEMETRY STREAM ---</div>
                        <div>Uptime: <span style={{ color: '#fff' }}>{formatUptime(uptime)}</span></div>
                        <div>Core CPU Load: <span style={{ color: cpu > 40 ? '#ef4444' : '#4ade80' }}>{cpu}%</span></div>
                        <div>Memory Matrix: <span style={{ color: '#fbbf24' }}>{ram}%</span></div>
                    </div>
                )}

                <div class="terminal-input-line">
                    <span>guest@amdev:~#</span>
                    <div class="terminal-cursor"></div>
                </div>
                <div ref={terminalEndRef} />
            </div>
        </div>
    );
};

export default Telemetry;
