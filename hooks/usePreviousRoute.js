// hooks/usePreviousRoute.js
import { useEffect, useRef } from 'react';
import { useRouter } from 'next/router';

const usePreviousRoute = () => {
    const router = useRouter();
    const previousPathRef = useRef('');

    useEffect(() => {
        // Store the current path in ref before it changes
        previousPathRef.current = router.asPath;
    }, [router.asPath]); // Update on path change
    
    return previousPathRef.current; // Return the previous path
};

export default usePreviousRoute;