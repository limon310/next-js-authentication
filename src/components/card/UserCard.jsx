"use client"
import { useSession } from 'next-auth/react';
import React from 'react';

const UserCard = () => {
    const session = useSession();
    console.log(session);
    return (
        <div>
            <h2 className='text-3xl font-bold'>User -- Client</h2>
            <div className='p-4 border-2 rounded-2xl'>
                {JSON.stringify(session)}
            </div>
        </div>
    );
};

export default UserCard;