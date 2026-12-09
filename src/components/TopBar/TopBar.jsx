import { useState } from 'react';

function TopBar() {
    //js 
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    return (
        <div data-slot="header-bar" className="flex items-center justify-end gap-3 border-b border-white/15 bg-topbar px-4 py-2 text-xs text-light 
        sm:px-8 ">
            {isLoggedIn ? (<button className="cursor-pointer rounded-none border capitalize border-white/50 bg-transparent px-3 py-2 hover:border-nav-hover hover:bg-brand font-bold tracking-wide"
                onClick={() => {
                    setIsLoggedIn(false);
                    console.log(isLoggedIn);
                }}> logout</button>
            ) : (<button className="cursor-pointer rounded-none border capitalize border-white/50 bg-transparent px-3 py-2 hover:border-nav-hover hover:bg-brand font-bold tracking-wide"
                onClick={() => {
                    setIsLoggedIn(true);
                    console.log(isLoggedIn);
                }}> login</button>

            )}
        </div>
    )
}

export default TopBar


