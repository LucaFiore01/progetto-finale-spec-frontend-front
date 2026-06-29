import { createContext, useEffect, useState } from "react";
import useSmartphones from "../customHook/useSmartphones";

// il context serve per condividere dati e funzioni tra piu componenti,
// senza dover passare le props manualmente da un componente all'altro
export const GlobalContext = createContext();

function GlobalProvider({ children }) {

    //uso il customHook useSmartphones per recupare gli smartphone dal BE
    // in questo modo tengo la logica della fetch separata dal Context 
    const { smartphones, fetchSmartphones, getSmartPhoneById } = useSmartphones();

    //stato glovale che contiene gli smartphone aggiunti ai preferiti
    // provo a recuperarli inizialmente dal localStorage
    const [favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem("favorites");

        if (savedFavorites) {
            return JSON.parse(savedFavorites);
        }
        return [];
    });

    //ogni volta che favorites cambia aggiorno il local storage
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    //stato globale che contiene gli smartphone da confrontare  inizialmente provo a recuperarli da localStorage
    const [compareList, setCompareList] = useState(() => {
        const savedCompare = localStorage.getItem("compareList");

        if (savedCompare) {
            return JSON.parse(savedCompare);
        }
        return [];
    });

    //ogni volta che compareList cambia aggiorno il local storage
    useEffect(() => {
        localStorage.setItem("compareList", JSON.stringify(compareList));
    }, [compareList]);


    //funzione per aggiungere o rimuovere uno smartphone dai preferiti
    const toggleFavorites = (smartphone) => {
        //constrollo se lo smartpgone è gia presente nei preferiti
        const alreadyFavorite = favorites.some((item) => item.id === smartphone.id);

        //se gia presente , lo rimuovo ( ritorno una versione filtrata dell'array favorites senza l'id che voglio rimuovere)
        if (alreadyFavorite) {
            setFavorites(favorites.filter((item) => item.id !== smartphone.id));
        }
        //altrimenti lo aggiungo
        else {
            setFavorites([...favorites, smartphone]);
        }
        console.log("Preferito cliccato:", smartphone);
    }

    //funzione che controlla sae uno smartphone è gia nei preferiti
    const isFavorite = (smartphoneId) => {
        return favorites.some((item) => item.id === smartphoneId);
    }

    // funzione per aggiungere uno smartphone al comparatore
    const addToCompare = (smartphone) => {
        //controllo se lo smartphone è gia nel comparatore
        const alreadyInCompare = compareList.some((item) => item.id === smartphone.id);

        if (alreadyInCompare) {
            alert("Questo smartphone è gia nel comparatore");
            return;
        }

        // manteniamo il confronto semplice: massimo 2 prodotti alla volta
        if (compareList.length >= 2) {
            alert("Puoi confrontare massimo due smartphone");
            return;
        }

        setCompareList([...compareList, smartphone]);
    }

    //funzione per rimuovere uno smartphone dal comparatore
    const removeFromCompare = (smartphoneId) => {
        setCompareList(compareList.filter((item) => item.id !== smartphoneId))
    };

    //funzione che controlla sae uno smartphone è gia nel comparatore
    const isInCompare = (smartphoneId) => {
        return compareList.some((item) => item.id === smartphoneId);
    }

    //funzione per svuotare il comparatore
    const clearCompare = () => {
        setCompareList([]);
    }

    //funzione per svuotare i preferiti 
    const clearFavorites = () => {
        setFavorites([]);
    }
    return (

        //il provider wrappa l'app e rende dispoinibili i valori inseriti in value.
        //tutti i componenti figli possono leggere smartphone e fetchSmartphones usando useContext
        <GlobalContext.Provider
            value={{ smartphones, fetchSmartphones, getSmartPhoneById, favorites, toggleFavorites, isFavorite, addToCompare, removeFromCompare, clearCompare, isInCompare, compareList, clearFavorites }} >
            {children}

        </GlobalContext.Provider>
    )
}

export default GlobalProvider