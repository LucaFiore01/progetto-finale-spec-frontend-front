import { useState, useEffect } from "react";

function useSmartphones() {

    //stato che contiene la lista degli smartphone ricevuti dal BE 
    const [smartphones, setSmartphones] = useState([]);

    //funzione che recupera gli smartphone all'endpoint http://localhost:3001/smartphones
    //I parametri  search e category sono opzionali : 
    const fetchSmartphones = async (search = "", category = "") => {
        try {

            //creo l'url in modo dinamico: uso URLSearchParams per costrutire la query string dell'URL
            const params = new URLSearchParams();

            //se l'utente ha scritto qualcosa nella barra di ricerca, aggiungo il parametro searcg alla query striing
            if (search) {
                params.append("search", search);
            }

            //se l'utente ha selezioanto una categoria aggiungo il parametro category alla query string
            if (category) {
                params.append("category", category);
            }

            //converto i parametri in stringa 
            const queryString = params.toString();


            //costruisco l'URL finale 
            //se query string esiste, chiamo /smartphones?title o /smartphones?category in base a cio che c'è dentro query string(search o category)
            //altrimenti chiamo /smartphones
            const url = queryString
                ? `${import.meta.env.VITE_API_URL}/smartphones?${queryString}`
                : `${import.meta.env.VITE_API_URL}/smartphones`;

            //effettuo la chiamata GET al BE e converto la risposta in JSON 
            const response = await fetch(url);
            const data = await response.json();
            console.log("Dati ricevuti:", data);

            //salvo nello stato l'array ricevuto dal BE
            setSmartphones(data);
        } catch (error) {
            console.error("Errore nel recupero dei dati", error);
        }
    }

    //funzione che recupera il dettaglio di un singolo prodotto smartphone tramite id
    const getSmartPhoneById = async (id) => {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/smartphones/${id}`);

            const data = await response.json();

            console.log("Dettaglio ricevuto", data);

            if (!data.success) {
                throw new Error(data.message);
            }

            return data.smartphone;

        } catch (error) {
            console.error("Errore nel recupero del dettaglio", error);
        }

    }

    //effettuo la chiamata API al caricamento del componente 
    useEffect(() => {
        fetchSmartphones();
    }, []);

    //rendo disponibili dati e funzione al GlobalContext
    return {
        smartphones, fetchSmartphones, getSmartPhoneById
    };
}

export default useSmartphones;