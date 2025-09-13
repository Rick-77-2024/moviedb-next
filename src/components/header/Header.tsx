
'use client';
import UserInfo from "@/components/user-info/UserInfo";
import './header.css'
import {FormEvent, useState} from "react";
import {useRouter} from "next/navigation";
import Image from "next/image";
import logo from "@/app/logo.svg";
import Link from "next/link";

const Header = () => {
    const [query, setQuery] = useState('')
    const router = useRouter()

    const handleSearch = (e: FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return
        router.push(`/movies/search?query=${encodeURIComponent(query.trim())}`);
        setQuery('')
    }

    return (
        <header>
            <div className="header-left">
                <Link href="/">
                    <Image src={logo} alt="Logo" width={150} height={70} className="logo" />
                </Link>
            </div>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder={'Search movies...'}
                    value={query} onChange={(e) => setQuery(e.target.value)}/>
                <button type={"submit"} className={'headerButton'}>Search</button>
            </form>
            <UserInfo/>
        </header>
    );
};

export default Header;
