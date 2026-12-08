<!DOCTYPE html>
<html lang="fr">

<head>
    <script defer src="dark-toggler.js"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css" />
    <title>Nothing | FR</title>
    <link rel="icon" href="../resources/ico/favicon.ico" />
</head>

<body>
    <?php require_once __DIR__ . '/header.php'; ?>
    <section class="screen bg-image1 text-primary flex items-end" id="hero">
        <article class="h-half-screen box-shadow w-screen flex items-end justify-start pl-2 pb-2">
            <div>
                <p class="font-ndot-bold text-xl uppercase">
                    Headphone ( 1 ) Pro</p>
                <h1 class="font-ntype82 font-thin text-5xl">
                    Une précision de studio pour<br> notre casque le plus abouti.</h1>
                <button class="font-ndot-bold text-sm uppercase primary">
                    Découvrir >
                </button>
            </div>
        </article>
    </section>
    <section class="screen bg-primary flex flex-col justify-center items-center pl-2" id="categories">
        <div class="grid grid-cols-2 justify-center items-center">
            <h2 class="font-ndot-bold uppercase">
                NYC,SEPT.2026
            </h2>
            <div>
                <h3 class="font-ntype82 font-thin text-5xl">Une conversation à New York avec Kelela + Sage Elsesser
                </h3>
                <p class="font-thin text-grey">Au Rockefeller Center, pour le lancement du Headphone (1) Pro.</p>
                <button class="font-ndot-bold text-sm uppercase secondary">Lire L'Interview ></button>
            </div>
        </div>
        <div>
            <h2 class="font-ntype82 font-thin text-5xl">Achetez par catégorie</h2>
            <div class="grid grid-cols-4">
                <article class="product flex flex-col">
                    <a href="./products.php?category=ecouteurs">
                        <img src="https://cdn.sanity.io/images/gtd4w1cq/production/5d9c0c7b4fb57a0b36ea19fea809acdc7d4e7c0b-1000x1000.webp"
                            alt="écouteurs">
                        <p>
                            <span class="uppercase font-ntype82 text-grey underline">écouteurs</span>
                            <span class="font-ndot-bold text-grey">></span>
                        </p>
                    </a>
                </article>
                <article class="product flex flex-col">
                    <a href="./products.php?category=casque">
                        <img src="https://cdn.sanity.io/images/gtd4w1cq/production/0039bedb58eeb1eb8ca5b3b3c9f108431de8be20-1000x1000.webp"
                            alt="casque">
                        <p>
                            <span class=" uppercase font-ntype82 text-grey underline">casque</span>
                            <span class="font-ndot-bold text-grey">></span>
                        </p>
                    </a>
                </article>
                <article class="product flex flex-col">
                    <a href="./products.php?category=phones">
                        <img src="https://cdn.sanity.io/images/gtd4w1cq/production/e9f0bd866dafffb3fb3fc5b3e0134240c4e3f47f-1000x1000.webp"
                            alt="téléphones">
                        <p>
                            <span class="uppercase font-ntype82 text-grey underline">téléphones</span>
                            <span class="font-ndot-bold text-grey">></span>
                        </p>
                    </a>
                </article>
                <article class="product flex flex-col">
                    <a href="./products.php?category=cmf">
                        <img src="https://cdn.sanity.io/images/gtd4w1cq/production/b6e221c969dc6513dca20e642b844b2ac523ef2c-1000x1000.webp"
                            alt="cmf">
                        <p>
                            <span class="uppercase font-ntype82 text-grey underline">cmf</span>
                            <span class="font-ndot-bold text-grey">></span>
                        </p>
                    </a>
                </article>
            </div>
        </div>
    </section>
</body>


</html>