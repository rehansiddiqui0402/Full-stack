import React from 'react'
import { useEffect,useState } from 'react';
const App = () => {
  return (
    const [setup, setSetup] = useState("");
    const [delivery, setDelivery] = useState("");

    const [isLoading, setIsLoading] = useState(false);

    const fetchJokes =  async () => {
      setIsLoading(true);

      try{
        const response = await fetch(
          "",
        ),

        const data = await response.json();

        setSetup(data.setup);
        setDelivery(data.delivery);

      } catch data = await response.json();

      setSetup(data.setup);
      setDelivery(data.delivery);


    }

    useEffect(() => {
      fetchJokes();
      

    })
   
    <div>
      
    </div>
  )
}

export default App;
