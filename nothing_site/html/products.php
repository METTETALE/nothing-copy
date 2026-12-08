<!DOCTYPE html>
<html lang="fr">

<head>
    <script defer src="dark-toggler.js"></script>
    <script defer src="products.js"></script>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css" />
    <title>Earbuds | Nothing | FR</title>
    <link rel="icon" href="./resources/ico/favicon.ico" />
</head>

<body>
    <?php require_once __DIR__ . '/header.php'; ?>
    <section id="hero" class="h-quarter-screen flex justify-center items-center text-primary">
        <h1 class="uppercase font-ndot-bold text-secondary">écouteurs</h1>
    </section>
    <main>
        <section class="bg-primary grid grid-cols-3 gap-1 justify-center items-center w-screen" id="products">
        </section>
    </main>
</body>


</html>