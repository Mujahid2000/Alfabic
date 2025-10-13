import React from 'react';
import Team from './Team';

const ParentTeam = () => {
    return (
        <div className='max-w-[1350px] mx-auto px-5 lg:px-13 py-15 lg:py-30 lg:h-screen'>
            <h1 className='pb-10 lg:pb-6 text-4xl font-semibold'>Meet Our Team</h1>
            <Team/>
        </div>
    );
};

export default ParentTeam;