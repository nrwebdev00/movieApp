import React from 'react';
import { useState } from 'react';
import Header from "./Components/Header.jsx";
import Search from "./Components/Search.jsx";

function App(props) {
    const [searchTerm, setSearchTerm] = useState('');
    return (
        <main>
            <div className="pattern" />
            <div className="wrapper">
                <Header />
                <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            </div>
        </main>
    );
}

export default App;