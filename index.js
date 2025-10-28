let temperature = 19;


if (temperature > 20)

    console.log("Gorąco");

else if (temperature > 30)

    console.log("Ciepło");

else if (temperature > 10)

    console.log("Chłodno");

else

    console.log("Zimno");

// dla temperatury rownej 25 wyswietli informacje : Cieplo

// dla temperatury rownej 5 wyswietli: zimno

//kolejnosc waronkow w tym przykladzie jest wazne poniewaz gdy ja zmienimy kod przestanie dzialac prawidlowo

// jesezli zamienimy 30 z 20 beda pokazywaly sie bledne odpowiedzi np dla 19 pokze zimno