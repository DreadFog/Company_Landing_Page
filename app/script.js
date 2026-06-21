// Load configuration and initialize the page
async function initializePageData() {
    try {
        // Load config.json
        const configResponse = await fetch('config.json');
        if (!configResponse.ok) {
            throw new Error('Erreur lors du chargement de la configuration');
        }
        const config = await configResponse.json();

        // Set site name and logo
        document.getElementById('siteName').textContent = config.siteName || 'Notre Entreprise';
        const logoImg = document.getElementById('siteLogo');
        if (config.siteLogo) {
            logoImg.src = config.siteLogo;
        } else {
            logoImg.style.display = 'none';
        }

        // Set footer year
        document.getElementById('footerYear').textContent = new Date().getFullYear();

        // Fetch company data from API
        const companySiren = config.companySiren;
        if (!companySiren) {
            throw new Error('SIREN de l\'entreprise non spécifié dans la configuration');
        }

        await fetchCompanyData(companySiren);

        // Display owned domains if available
        if (config.ownedDomains && config.ownedDomains.length > 0) {
            displayOwnedDomains(config.ownedDomains);
        }

    } catch (error) {
        console.error('Erreur:', error);
        displayError(`Une erreur s'est produite: ${error.message}`);
    }
}

// Fetch company data from the French government API
async function fetchCompanyData(siren) {
    try {
        const apiUrl = `https://recherche-entreprises.api.gouv.fr/search?q=${siren}`;
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error(`Erreur API: ${response.status}`);
        }

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            const company = data.results[0];
            displayCompanyInfo(company);
        } else {
            throw new Error('Entreprise non trouvée');
        }

    } catch (error) {
        console.error('Erreur lors de la récupération des données:', error);
        displayError(`Impossible de charger les données de l'entreprise: ${error.message}`);
    }
}

// Display company information
function displayCompanyInfo(company) {
    // Hide loading message and show company info
    document.getElementById('loadingMessage').style.display = 'none';
    document.getElementById('companyInfo').style.display = 'block';

    // Set company name
    document.getElementById('companyName').textContent = company.nom_complet || company.nom_raison_sociale;

    // Set company description: "Nous sommes {nom} basés à {localisation}, etc..."
    const commune = company.siege?.libelle_commune || 'une localisation';
    const codePostal = company.siege?.code_postal || '';
    const location = codePostal ? `${commune} (${codePostal})` : commune;
    const description = `Nous sommes ${company.nom_complet || company.nom_raison_sociale} basés à ${location}. Nous opérons dans le secteur d'activité ${getActivityLabel(company.activite_principale)}.`;
    document.getElementById('companyDescription').textContent = description;

    // Set address details
    if (company.siege) {
        const siege = company.siege;
        const fullAddress = `${siege.numero_voie} ${siege.libelle_voie}`;
        document.getElementById('companyAddress').textContent = fullAddress || 'Non disponible';
        document.getElementById('companyCity').textContent = siege.libelle_commune || 'Non disponible';
        document.getElementById('companyPostalCode').textContent = siege.code_postal || 'Non disponible';
    }

    // Set activity
    document.getElementById('companyActivity').textContent = `${company.activite_principale} - ${getActivityLabel(company.activite_principale)}` || 'Non disponible';

    document.getElementById('companyEstablishments').textContent = `${company.nombre_etablissements_ouverts ?? 0}`;

    // Set SIREN
    document.getElementById('companySiren').textContent = company.siren;

    // Display management if available
    if (company.dirigeants && company.dirigeants.length > 0) {
        displayManagement(company.dirigeants);
    }
}

// Display management information
function displayManagement(dirigeants) {
    const managementSection = document.getElementById('managementSection');
    const managementList = document.getElementById('managementList');

    managementList.innerHTML = '';

    dirigeants.forEach(dirigeant => {
        const item = document.createElement('div');
        item.className = 'management-item';

        const name = `${dirigeant.prenoms} ${dirigeant.nom}`.trim();
        const birthYear = dirigeant.annee_de_naissance ? `(${dirigeant.annee_de_naissance})` : '';
        const position = dirigeant.qualite || 'Dirigeant';

        item.innerHTML = `
            <strong>${name} ${birthYear}</strong>
            <p><strong>Poste:</strong> ${position}</p>
        `;

        managementList.appendChild(item);
    });

    managementSection.style.display = 'block';
}

// Display owned domains/companies
function displayOwnedDomains(domains) {
    const domainsSection = document.getElementById('domainsSection');
    const domainsList = document.getElementById('domainsList');

    domainsList.innerHTML = '';

    domains.forEach(domain => {
        const card = document.createElement('div');
        card.className = 'domain-card';

        const imageHtml = domain.image ? `<img src="${domain.image}" alt="${domain.name}" class="domain-image">` : `<div class="domain-image" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem;">${domain.name}</div>`;

        const addressHtml = domain.address ? `<div class="domain-info"><strong>Adresse:</strong> ${domain.address}</div>` : '';

        card.innerHTML = `
            ${imageHtml}
            <div class="domain-content">
                <h3>${domain.name}</h3>
                <p>${domain.description || 'Découvrez notre service'}</p>
                ${addressHtml}
                <a href="${domain.url}" target="_blank" rel="noopener noreferrer" class="domain-link">Visiter le site</a>
            </div>
        `;

        domainsList.appendChild(card);
    });

    domainsSection.style.display = 'block';
}

// Display error message
function displayError(message) {
    document.getElementById('loadingMessage').style.display = 'none';
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

// Get a readable label for activity codes
function getActivityLabel(code) {
    // This is a simple mapping of common activity codes
    // You can expand this as needed
    const activityMap = {
        '56.10C': 'Restauration avec service à table',
        '56.11J': 'Restauration traditionnelle',
        '70.10Z': 'Activités des sièges sociaux',
        '70.10Y': 'Conseil en gestion et organisation',
        '70.10A': 'Conseil en stratégie',
        '68.10A': 'Agences immobilières',
        '78.10A': 'Agences de placement de personnel',
    };

    return activityMap[code] || 'Service';
}

// Initialize the page when DOM is loaded
document.addEventListener('DOMContentLoaded', initializePageData);
