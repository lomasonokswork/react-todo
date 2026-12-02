import { useEffect, useState } from 'react';

// Types out each line, deletes it, then moves to the next one
function Typewriter({ lines }) {
    const [text, setText] = useState('');
    const [lineIndex, setLineIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        const full = lines[lineIndex];
        let delay = deleting ? 30 : 70;

        if (!deleting && text === full) delay = 1800;
        if (deleting && text === '') delay = 300;

        const timer = setTimeout(() => {
            if (!deleting && text === full) {
                setDeleting(true);
            } else if (deleting && text === '') {
                setDeleting(false);
                setLineIndex((lineIndex + 1) % lines.length);
            } else {
                setText(full.slice(0, text.length + (deleting ? -1 : 1)));
            }
        }, delay);

        return () => clearTimeout(timer);
    }, [text, deleting, lineIndex, lines]);

    return <p className="typewriter">{'> '}{text}<span className="caret">█</span></p>;
}

export default Typewriter;
