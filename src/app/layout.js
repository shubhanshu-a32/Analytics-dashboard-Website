import {Inter} from 'next/font/google';
import './globals.css';
import {ThemeProvider} from '@/components/dashboard/ThemeProvider';

const inter = Inter({subsets: ['latin']});

export const metadata = {
    title: 'ADmyBRAND Insights Dashboard',
    description: 'AI-Powered Analytics Dashboard for Digital Marketing Agencies',
};

export default function RootLayout({children}) {
    return (
        <html lang='en' suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                attribute='class'
                defaultTheme='system'
                enableSystem
                disableTransitionOnChange
                >
                    {children}
                </ThemeProvider>
            </body>
        </html>
    );
}