import React from 'react';
import PublicLayout from '@/src/components/PublicLayout';
import { cookies } from 'next/headers';
// import { redirect } from 'next/navigation';
import { Slide, ToastContainer } from 'react-toastify';

const layoutDashboard = async ({ children }: { children: React.ReactNode }) => {

    const cookieStore = await cookies();
    const token = cookieStore?.get('token')?.value;
    console.log('layout Dashboard token:', token);
    // console.log('token', token)
    // if (!token) {
    //     redirect('/signin')
    // }
    return (
        <PublicLayout>
            {children}
            <ToastContainer transition={Slide} autoClose={2500} hideProgressBar />
        </PublicLayout>
    );
};

export default layoutDashboard;