import LoadingSkeleton from '@/components/skeleton/LoadingSkeleton';
import React from 'react';

const loading = () => {
    return (
        <div className='grid grid-cols-3 gap-5'>
            {
                [...Array(12)].map((_, index) => <LoadingSkeleton key={index}></LoadingSkeleton>)
            }
            
        </div>
    );
};

export default loading;