import type {Metadata} from 'next';
import './globals.css';
export const metadata:Metadata={title:{default:'Relay — Every conversation is a storefront.',template:'%s · Relay'},description:'A functional commerce sandbox for messaging-first shops. Explore conversations, products, inventory and orders.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en-GB"><body>{children}</body></html>;}
