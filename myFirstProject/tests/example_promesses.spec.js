// Fonction pour formater la date de manière lisible
function formatDate() {
    const now = new Date();
    return now.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        fractionalSecondDigits: 3 
    });
}

// Fonction qui retourne une promesse avec un timeout
function tacheAsynchrone(nom, duree, doitEchouer = false) {
    console.log(`[${formatDate()}] 🟡 Début de la tâche: ${nom} (${duree}ms)`);
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (doitEchouer) {
                console.log(`[${formatDate()}] 🔴 Échec de: ${nom}`);
                reject(new Error(`Échec de ${nom}`));
            } else {
                console.log(`[${formatDate()}] ✅ Succès de: ${nom}`);
                resolve(`Résultat de ${nom}`);
            }
        }, duree);
    });
}

// Exécution séquentielle avec async/await
async function executionSequentielles() {
    console.log('\n==== DÉBUT EXÉCUTION SÉQUENTIELLE ====');
    
    try {
        const resultat1 = await tacheAsynchrone('Tâche 1', 2000);
        console.log(`[${formatDate()}] 📦 Résultat reçu: ${resultat1}`);
        
        const resultat2 = await tacheAsynchrone('Tâche 2', 1000);
        console.log(`[${formatDate()}] 📦 Résultat reçu: ${resultat2}`);
        
        console.log(`[${formatDate()}] 🎉 Toutes les tâches séquentielles sont terminées`);
    } catch (erreur) {
        console.error(`[${formatDate()}] ❌ Erreur attrapée: ${erreur.message}`);
    }
}

// Exécution en parallèle
async function executionParallele() {
    console.log('\n==== DÉBUT EXÉCUTION PARALLÈLE ====');
    
    try {
        // Lancement des tâches en parallèle
        const promesse1 = tacheAsynchrone('Tâche parallèle 1', 3000);
        const promesse2 = tacheAsynchrone('Tâche parallèle 2', 1500);
        const promesse3 = tacheAsynchrone('Tâche parallèle 3', 2000, true); // Celle-ci va échouer
        
        console.log(`[${formatDate()}] 📡 Toutes les promesses lancées, attente des résultats...`);
        
        // Attente des résultats
        const [resultat1, resultat2, resultat3] = await Promise.allSettled([
            promesse1, promesse2, promesse3
        ]);
        
        console.log(`[${formatDate()}] 📊 Résultats:`);
        console.log(`- Tâche 1: ${resultat1.status}`, resultat1.status === 'fulfilled' ? resultat1.value : resultat1.reason.message);
        console.log(`- Tâche 2: ${resultat2.status}`, resultat2.status === 'fulfilled' ? resultat2.value : resultat2.reason.message);
        console.log(`- Tâche 3: ${resultat3.status}`, resultat3.status === 'fulfilled' ? resultat3.value : resultat3.reason.message);
        
    } catch (erreur) {
        console.error(`[${formatDate()}] ❌ Erreur: ${erreur.message}`);
    }
}

// Exécution avec timeout personnalisé
function avecTimeout(promesse, timeoutMs, nom) {
    console.log(`\n[${formatDate()}] ⏰ Début avec timeout de ${timeoutMs}ms pour ${nom}`);
    
    const timeoutPromesse = new Promise((_, reject) => {
        setTimeout(() => {
            reject(new Error(`Timeout dépassé pour ${nom} (${timeoutMs}ms)`));
        }, timeoutMs);
    });
    
    
    return Promise.race([promesse, timeoutPromesse]);
}

// Exécution avec gestion de timeout
async function executionAvecTimeout() {
    console.log('\n==== DÉBUT EXÉCUTION AVEC TIMEOUT ====');
    
    try {
        const promesseLente = tacheAsynchrone('Tâche lente', 5000);
        const resultat = await avecTimeout(promesseLente, 3000, 'Tâche lente');
        console.log(`[${formatDate()}] 📦 Résultat avec timeout: ${resultat}`);
    } catch (erreur) {
        console.error(`[${formatDate()}] ❌ Erreur de timeout: ${erreur.message}`);
    }
}

// Exécution des exemples
async function demoToutesLesExecutions() {
    console.log(`[${formatDate()}] Démonstration du fonctionnement des promesses avec timeout\n`);
     
    // await executionSequentielles();
    // await executionParallele();
    // await executionAvecTimeout();
    
    console.log(`\n[${formatDate()}] 🏁 Fin de la démonstration`);
}

// Démarrer la démonstration et gérer la fin du processus
demoToutesLesExecutions()
    .then(() => {
        console.log('Toutes les promesses sont terminées');
    })
    .catch((erreur) => {
        console.error('Erreur globale:', erreur);
    });