let home = document.getElementById("home")
let Carte = document.getElementById("Carte")


function page(choix){
    if (choix == "home"){
        home.style.display = "block"
        Carte.style.display = "none"
    }
    else if (choix == "Carte"){
        home.style.display = "none"
        Carte.style.display = "block"
        Combat();
    }
}

let darkModeEnabled = false
function dark(){
    let body = document.getElementById("bodyId")
    let bouton = document.getElementById("boutonId")

    if(darkModeEnabled == false){
        body.style.backgroundColor = "black"
        body.style.color = "bisque"
        bouton.innerText = " White Mode"
    
    }
    else {
        body.style.backgroundColor = "bisque"
        body.style.color = "black"
        bouton.innerText = "Dark Mode"
    }
    darkModeEnabled = !darkModeEnabled

 
}

let perso1 = {
    nom : "Nom",
    hp : 17 ,
    degat : 3,
    vitesse : 2
}

let perso2 = {
    nom : " Nom2",
    hp : 18 ,
    degat : 5,
    vitesse : 20


}
/*
class Perso{
    constructor(nom, hp, degat, vitesse){
        this.nom = nom;
        this.hp = hp;
        this
    }
}
let maya = new Perso ("Maya", )

function attaque(perso1, perso2){
    perso2.hp = perso2.hp - perso1.degat

}

function combat(){
    while (perso1.hp > perso2.degat && perso2.hp > perso1.degat){
        attaque(perso1, perso2)
        tmp=perso1
        perso1=perso2
        perso2 = tmp
        console.log (perso1.nom + "a" + perso1.hp)   
        console.log (perso2.nom + "a" + perso2.hp)
    }
    console.log (perso2.nom + "a gagné")

}
*/

function weightedRandom(heros, malchances) {
    let totalMalchances = 0;
    for (let malchance of malchances) {
        totalMalchances += malchance;
    }
    let random = Math.random() * totalMalchances;
    for(let i = 0; i < heros.length; i++) {
        if(random < malchances[i]) {
            return heros[i];
        }
        random -= malchances[i];
    }
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min)) + min;
}


function attendreUnClic(actionsParBouton) {
    const boutons = [...actionsParBouton.keys()];

    return new Promise((resolve) => {
        function nettoyer() {
            boutons.forEach((bouton) => {
                bouton.removeEventListener("click", gererClic);
            });
        }

        function gererClic(event) {
            const boutonClique = event.currentTarget;
            nettoyer();

            // Exécute l'action associée au bouton choisi.
            actionsParBouton.get(boutonClique)();

            resolve(boutonClique);
        }

        boutons.forEach((bouton) => {
            if (!bouton) {
                throw new Error("Un des boutons de combat est introuvable dans la page.");
            }

            bouton.addEventListener("click", gererClic);
        });
    });
}


const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function Combat() {

    imgLloyd = document.getElementById('Lloyd');
    imgColette = document.getElementById('Colette');
    imgGenis = document.getElementById('Genis');
    imgRaine = document.getElementById('Raine');
    imgKratos = document.getElementById('Kratos');
    imgSheena = document.getElementById('Sheena');
    imgZelos = document.getElementById('Zelos');
    imgPresea = document.getElementById('Presea');
    imgRegal = document.getElementById('Regal');

    imgYggdrasil = document.getElementById('Yggdrasil');

    textePVLloyd = document.getElementById('PVLloyd');
    
    textePVColette = document.getElementById('PVColette');
    textePVGenis = document.getElementById('PVGenis');
    textePVRaine = document.getElementById('PVRaine');
    textePVKratos = document.getElementById('PVKratos');
    textePVSheena = document.getElementById('PVSheena');
    textePVZelos = document.getElementById('PVZelos');
    textePVPresea = document.getElementById('PVPresea');
    textePVRegal = document.getElementById('PVRegal');
 
    textePVYggdrasil = document.getElementById('PVYggdrasil');

    textePVmaxLloyd = document.getElementById('PVmaxLloyd');
    textePVmaxColette = document.getElementById('PVmaxColette');
    textePVmaxGenis = document.getElementById('PVmaxGenis');
    textePVmaxRaine = document.getElementById('PVmaxRaine');
    textePVmaxKratos = document.getElementById('PVmaxKratos');
    textePVmaxSheena = document.getElementById('PVmaxSheena');
    textePVmaxZelos = document.getElementById('PVmaxZelos');
    textePVmaxPresea = document.getElementById('PVmaxPresea');
    textePVmaxRegal = document.getElementById('PVmaxRegal');
 
    textePVmaxYggdrasil = document.getElementById('PVmaxYggdrasil');

    textePMLloyd = document.getElementById('PMLloyd');
    textePMColette = document.getElementById('PMColette');
    textePMGenis = document.getElementById('PMGenis');
    textePMRaine = document.getElementById('PMRaine');
    textePMKratos = document.getElementById('PMKratos');
    textePMSheena = document.getElementById('PMSheena');
    textePMZelos = document.getElementById('PMZelos');
    textePMPresea = document.getElementById('PMPresea');
    textePMRegal = document.getElementById('PMRegal');

    textePMmaxLloyd = document.getElementById('PMmaxLloyd');
    textePMmaxColette = document.getElementById('PMmaxColette');
    textePMmaxGenis = document.getElementById('PMmaxGenis');
    textePMmaxRaine = document.getElementById('PMmaxRaine');
    textePMmaxKratos = document.getElementById('PMmaxKratos');
    textePMmaxSheena = document.getElementById('PMmaxSheena');
    textePMmaxZelos = document.getElementById('PMmaxZelos');
    textePMmaxPresea = document.getElementById('PMmaxPresea');
    textePMmaxRegal = document.getElementById('PMmaxRegal');
 


    Lloyd = new Personage("Lloyd", 3, 2, 5, 5, 1);
    Lloyd.setImg(imgLloyd);
    Lloyd.setPV(6);
    Lloyd.setPVMax(Lloyd.getPV());
    Lloyd.setTextPV(textePVLloyd, Lloyd.getPV());
    Lloyd.setPM(10);
    Lloyd.setPMMax(Lloyd.getPM());
    Lloyd.setTextPM(textePMLloyd,Lloyd.getPM());
    Lloyd.setTextPMMax(textePMmaxLloyd, 10);
    Lloyd.setTextPVMax(textePVmaxLloyd, 6);

    Colette = new Personage("Colette", 2, 1, 7, 5, 1);
    Colette.setImg(imgColette);
    Colette.setPV(4);
    Colette.setPVMax(Colette.getPV());
    Colette.setTextPV(textePVColette, Colette.getPV());
    Colette.setPM(10);
    Colette.setPMMax(Colette.getPM());
    Colette.setTextPM(textePMColette,Colette.getPM());
    Colette.setTextPMMax(textePMmaxColette, 10);
    Colette.setTextPVMax(textePVmaxColette, 4);


    Genis = new Personage("Genis", 1, 1, 10, 3, 1,);
    
    Genis.setImg(imgGenis);
    Genis.setPV(4);
    Genis.setPVMax(Genis.getPV());
    Genis.setTextPV(textePVGenis, Genis.getPV());
    Genis.setPM(12);
    Genis.setPMMax(Genis.getPM());
    Genis.setTextPM(textePMGenis,Genis.getPM());
    Genis.setTextPMMax(textePMmaxGenis, 12);
    Genis.setTextPVMax(textePVmaxGenis, 4);
    

    Raine = new Personage("Raine", 2, 1, 7, 3, 1);
    
    Raine.setImg(imgRaine);
    Raine.setPV(6);
    Raine.setPVMax(Raine.getPV());
    Raine.setTextPV(textePVRaine, Raine.getPV());
    Raine.setPM(12);
    Raine.setPMMax(Raine.getPM());
    Raine.setTextPM(textePMRaine,Raine.getPM());
    Raine.setTextPMMax(textePMmaxRaine, 12);
    Raine.setTextPVMax(textePVmaxRaine, 6);
    
    
    Kratos = new Personage("Kratos", 3, 2, 4, 4, 1);

    Kratos.setImg(imgKratos);
    Kratos.setPV(6);
    Kratos.setPVMax(Kratos.getPV());
    Kratos.setTextPV(textePVKratos, Kratos.getPV());
    Kratos.setPM(10);
    Kratos.setPMMax(Kratos.getPM());
    Kratos.setTextPM(textePMKratos,Kratos.getPM());
    Kratos.setTextPMMax(textePMmaxKratos, 10);
    Kratos.setTextPVMax(textePVmaxKratos, 6);


    Sheena = new Personage("Sheena", 2, 2, 15, 4, 1);

    Sheena.setImg(imgSheena);
    Sheena.setPV(4);
    Sheena.setPVMax(Sheena.getPV());
    Sheena.setTextPV(textePVSheena, Sheena.getPV());
    Sheena.setPM(10);
    Sheena.setPMMax(Sheena.getPM());
    Sheena.setTextPM(textePMSheena,Sheena.getPM());
    Sheena.setTextPMMax(textePMmaxSheena, 10);
    Sheena.setTextPVMax(textePVmaxSheena, 4);


    Zelos = new Personage("Zelos", 3, 2, 7, 2, 1);

    Zelos.setImg(imgZelos);
    Zelos.setPV(6);
    Zelos.setPVMax(Zelos.getPV());
    Zelos.setTextPV(textePVZelos, Zelos.getPV());
    Zelos.setPM(10);
    Zelos.setPMMax(Zelos.getPM());
    Zelos.setTextPM(textePMZelos,Zelos.getPM());
    Zelos.setTextPMMax(textePMmaxZelos, 10);
    Zelos.setTextPVMax(textePVmaxZelos, 6);


    Presea = new Personage("Presea", 4, 2, 6,5 , 1);

    Presea.setImg(imgPresea);
    Presea.setPV(5);
    Presea.setPVMax(Presea.getPV());
    Presea.setTextPV(textePVPresea, Presea.getPV());
    Presea.setPM(10);
    Presea.setPMMax(Presea.getPM());
    Presea.setTextPM(textePMPresea,Presea.getPM());
    Presea.setTextPMMax(textePMmaxPresea, 10);
    Presea.setTextPVMax(textePVmaxPresea, 5);


    Regal = new Personage("Regal", 3, 2, 5, 7, 1);

    Regal.setImg(imgRegal);
    Regal.setPV(8);
    Regal.setPVMax(Regal.getPV());
    Regal.setTextPV(textePVRegal, Regal.getPV());
    Regal.setPM(10);
    Regal.setTextPM(textePMRegal,Regal.getPM());
    Regal.setPMMax(Regal.getPM());
    Regal.setTextPMMax(textePMmaxRegal, 10);
    Regal.setTextPVMax(textePVmaxRegal, 8);

    Yggdrasil = new Personage ("Yggdrasil", 3,1, 2, 3, 6);

    Yggdrasil.setImg(imgYggdrasil);
    Yggdrasil.setPV(500);
    Yggdrasil.setPVMax(Yggdrasil.getPV());
    Yggdrasil.setTextPV(textePVYggdrasil, Yggdrasil.getPV());
    Yggdrasil.setTextPVMax(textePVmaxYggdrasil, 500);

    liste_heros = [Lloyd, Colette, Genis, Raine, Kratos, Sheena, Zelos, Presea, Regal];

    const Lloyd_attack_btn = document.getElementById('Lloyd_attack');
    const Colette_attack_btn = document.getElementById('Colette_attack');
    const Genis_attack_btn = document.getElementById('Genis_attack');
    const Raine_attack_btn = document.getElementById('Raine_attack');    
    const Kratos_attack_btn = document.getElementById('Kratos_attack');    
    
    const Lloyd_attack_magie_btn = document.getElementById('Lloyd_attack_magie');
    const Colette_attack_magie_btn = document.getElementById('Colette_attack_magie');
    const Genis_attack_magie_btn = document.getElementById('Genis_attack_magie');
    const Raine_soin_multi_btn = document.getElementById('Raine_soin_multi');
    const Kratos_soin_btn = document.getElementById('Kratos_soin');
    const Raine_Resurection_btn = document.getElementById('Raine_Resurection');
    
    const Sheena_attack_btn = document.getElementById('Sheena_attack');
    const Zelos_attack_btn = document.getElementById('Zelos_attack');
    const Presea_attack_btn = document.getElementById('Presea_attack');
    const Regal_attack_btn = document.getElementById('Regal_attack');

    const Sheena_Invocation_btn = document.getElementById('Sheena_Invocation');
    const Zelos_attack_magie_btn = document.getElementById('Zelos_attack_magie');
    const Presea_attack_magie_btn = document.getElementById('Presea_attack_magie');
    const Regal_attack_magie_btn = document.getElementById('Regal_attack_magie');
    const Regal_soin_rapide_btn = document.getElementById('Regal_soin_rapide');    
    
    Lloyd.setAttackButton(Lloyd_attack_btn);
    Colette.setAttackButton(Colette_attack_btn);
    Genis.setAttackButton(Genis_attack_btn);
    Raine.setAttackButton(Raine_attack_btn);
    Kratos.setAttackButton(Kratos_attack_btn);
    Sheena.setAttackButton(Sheena_attack_btn);
    Zelos.setAttackButton(Zelos_attack_btn);
    Presea.setAttackButton(Presea_attack_btn);
    Regal.setAttackButton(Regal_attack_btn);

    Lloyd.setMagicDirectAttackButton(Lloyd_attack_magie_btn);
    Colette.setMagicAttackButton(Colette_attack_magie_btn);  
    Genis.setMagicAttackButton(Genis_attack_magie_btn);
    Raine.setMultiSoinButton(Raine_soin_multi_btn);
    Kratos.setSoinButton(Kratos_soin_btn);
    Raine.setResurectButton(Raine_Resurection_btn);
    
    Sheena.setMagicAttackButton(Sheena_Invocation_btn);
    Zelos.setMagicAttackButton(Zelos_attack_magie_btn);
    Presea.setHeavyAttackButton(Presea_attack_magie_btn);
    Regal.setMagicDirectAttackButton(Regal_attack_magie_btn);
    Regal.setQuickHealButton(Regal_soin_rapide_btn);
    



    let allHeroesAlive = true;
    
    let persoAyantBesoinDeSoin = liste_heros[0];

    while(allHeroesAlive && Yggdrasil.isAlive()) {
        
        let PVAvantDeclenchementMagie = Yggdrasil.getPV();
                
        for(let i = 0; i < liste_heros.length ; i++) {
            liste_heros[i].declencheMagie();
        }

        const actionsParBouton = new Map([
            [Lloyd_attack_btn, () => Lloyd.attaque(Yggdrasil)],
            [Colette_attack_btn, () => Colette.attaque(Yggdrasil)],
            [Genis_attack_btn, () => Genis.attaque(Yggdrasil)],
            [Raine_attack_btn, () => Raine.attaque(Yggdrasil)],
            [Kratos_attack_btn, () => Kratos.attaque(Yggdrasil)],
            [Sheena_attack_btn, () => Sheena.attaque(Yggdrasil)],
            [Zelos_attack_btn, () => Zelos.attaque(Yggdrasil)],
            [Presea_attack_btn, () => Presea.attaque(Yggdrasil)],
            [Regal_attack_btn, () => Regal.attaque(Yggdrasil)],

            [Lloyd_attack_magie_btn, () => Lloyd.attaque_magique_rapide(Yggdrasil)],
            [Colette_attack_magie_btn, () => Colette.attaque_magique(Yggdrasil)],
            [Genis_attack_magie_btn, () => Genis.attaque_magique(Yggdrasil)],

            [Raine_soin_multi_btn, () => Raine.soin_multi(liste_heros)],
            [Kratos_soin_btn, () => Kratos.soin_rapide(persoAyantBesoinDeSoin)],
            [Raine_Resurection_btn, () => Raine.resurect(persoAyantBesoinDeSoin)],

            [Sheena_Invocation_btn, () => Sheena.attaque_magique(Yggdrasil)],
            [Zelos_attack_magie_btn, () => Zelos.attaque_magique(Yggdrasil)],
            [Presea_attack_magie_btn, () => Presea.attaque_magique_lourde(Yggdrasil)],
            [Regal_attack_magie_btn, () => Regal.attaque_magique_rapide(Yggdrasil)],
            [Regal_soin_rapide_btn, () => Regal.soin_rapide(persoAyantBesoinDeSoin)]
        ]);

        await attendreUnClic(actionsParBouton);

        let PVApresDeclenchementMagie = Yggdrasil.getPV();
        
        let totalDammageSurYggdrasil = PVAvantDeclenchementMagie - PVApresDeclenchementMagie;
        
        if(Yggdrasil.isChocked(totalDammageSurYggdrasil) == false){
            Yggdrasil.declencheMagie();
        }
        
        let list_of_hero_alive = [];
        let list_of_hero_alive_malchances = [];
        for(let i = 0; i < liste_heros.length; i++) {
            if(liste_heros[i].isAlive()) {
                list_of_hero_alive.push(liste_heros[i]);
                list_of_hero_alive_malchances.push(liste_heros[i].getMalChance());
            }
        }

        await delay(3000);
        let nbRand = getRandomInt(1,10);
        console.log(nbRand);
        if(Yggdrasil.getPM() >= Yggdrasil.getDepenseMagique() && (nbRand > 7)) {
            Yggdrasil.attaque_magiqueMulti(list_of_hero_alive);
        } else {
            if (list_of_hero_alive.length > 0) {
                let targeted_hero = weightedRandom(list_of_hero_alive, list_of_hero_alive_malchances);
                Yggdrasil.attaque(targeted_hero);
            }
        }

        let ecart = 0;
        for(let i = 0; i < liste_heros.length ; i++) {
            ecartCourant = liste_heros[i].getPVMax() - liste_heros[i].getPV();
            if(ecart < ecartCourant) {
                ecart = ecartCourant;
                persoAyantBesoinDeSoin = liste_heros[i];
            }
        }

        list_of_hero_alive = [];
        for(let i = 0; i < liste_heros.length; i++) {
            if(liste_heros[i].isAlive()) {
                list_of_hero_alive.push(liste_heros[i]);
            }
        }
        if (list_of_hero_alive.length == 0) {
            allHeroesAlive = false;
        }        
    }
    if(Yggdrasil.isAlive()) {
        console.log('Perdu');
    } else {
        console.log('Gagné');
    }
}

class Personage {
    constructor(nom,Attaque,MalChance,Attaque_Magique,Dépense_magique, resistance){
        this.isChargingSoin = false;
        this.isChargingAttaque = false;
        this.isChargingAttaqueMulti = false;
        this.isChargingSoinMulti = false;
        this.isChargingResurect = false;
        this.alive = true;
        this.nom = nom;
        this.Attaque = Attaque;
        this.MalChance = MalChance;
        this.Attaque_Magique = Attaque_Magique;
        this.Dépense_magique = Dépense_magique;
        this.resistance = resistance;
    }

    isChocked(dammage) {
        if(this.isCharging() && dammage >= this.resistance) {
            this.isChargingAttaque = false;
            this.isChargingSoin = false;
            this.isChargingResurect = false;
            this.isChargingSoinMulti = false;
            this.isChargingAttaqueMulti = false;
            if (darkModeEnabled) {
                this.getImg().style.backgroundColor = "fond-clignotant-rouge-et-noir";
            } else {
                this.getImg().style.backgroundColor = "fond-clignotant-rouge-et-bisque";
            }
        }
        return (this.isCharging() && dammage >= this.resistance);
    }

    isCharging() {
        return (this.isChargingAttaque || this.isChargingSoin || this.isChargingResurect || this.isChargingSoinMulti || this.isChargingAttaqueMulti);
    }

    isAlive() {
        return this.alive;
    }

    setAlive() {
        this.alive = true;
    }

    getImg() {
        return this.img;
    }

    getDepenseMagique() {
        return this.Dépense_magique;
    }

    getPV(){
        return this.PV;
    } 
    getPM(){
        return this.PM;
    }

    getPVMax(){
        return this.PVMax;
    }

    getMalChance() {
        return this.MalChance;
    }

    disableAllActionButtons() {
        /*
        this.directMagicAttackBtn.disabled = true;
        this.magicAttackBtn.disabled = true;
        this.healAllBtn.disabled = true;
        this.healBtn.disabled = true;
        this.resurectnBtn.disabled = true;
        this.attackMagieBtn.disabled = true;
        this.directAttackMagieBtn.disabled = true;
    */
    }

    enableAllActionButtons() {
      /*
        this.directMagicAttackBtn.disabled = false;
        this.magicAttackBtn.disabled = false;
        this.healAllBtn.disabled = false;
        this.healBtn.disabled = false;
        this.resurectnBtn.disabled = false;
        this.attackMagieBtn.disabled = false;
        this.directAttackMagieBtn.disabled = false;
    */
        }


    getDammaged(dammage){
        
        this.PV = this.PV - dammage;
        if(this.PV <= 0) {
            this.PV = 0;
            this.alive = false;
            this.disableAllActionButtons();   
        
            this.getImg().style.backgroundColor = "grey";
            this.getImg().classList.remove("fond-clignotant-rouge-et-gris");
        } else if(this.isCharging()) {
            this.getImg().style.backgroundColor = "blue";
            this.getImg().classList.remove("fond-clignotant-rouge-et-bleus");
            setTimeout(() => {this.getImg().classList.add("fond-clignotant-rouge-et-bleu");}, 500);
        } else if (darkModeEnabled) {
            this.getImg().style.backgroundColor = "black";
            this.getImg().classList.remove("fond-clignotant-rouge-et-noir");
            setTimeout(() => {this.getImg().classList.add("fond-clignotant-rouge-et-noir");}, 500);
        } else {
            this.getImg().style.backgroundColor = "bisque";
            this.getImg().classList.remove("fond-clignotant-rouge-et-bisque");  
            setTimeout(() => {this.getImg().classList.add("fond-clignotant-rouge-et-bisque");}, 500);
        }
        if(this.isCharging() && dammage >= this.resistance) {
            this.isChargingAttaque = false;
            this.isChargingSoin = false;
            this.isChargingResurect = false;
            this.isChargingSoinMulti = false;
            this.isChargingAttaqueMulti = false;
        }
        this.textPV.textContent = this.PV;
    }

    attaque(Adversaire){
        if(this.alive) {
            Adversaire.getDammaged(this.Attaque);
            this.PM = this.PM + 1;
            if(this.PM >= this.PMMax) {
                this.PM = this.PMMax;
            }
        }
    }

    attaque_magique_rapide(Adversaire){
        if(this.PM >=  this.Dépense_magique && this.alive) {
            Adversaire.getDammaged(this.Attaque_Magique);
            this.PM = this.PM - this.Dépense_magique;
            this.textPM.textContent = this.PM;
        }
    }

    attaque_magique(Adversaire){
        if(this.PM >= this.Dépense_magique && this.alive) {
            this.isChargingAttaque = true;
            this.cible = Adversaire;
            this.getImg().style.backgroundColor = "blue";
            this.disableAllActionButtons();
        }
    }

    attaque_magiqueMulti(listeAdversaires){
        if(this.PM >= this.Dépense_magique && this.alive) {
            this.getImg().style.backgroundColor = "blue";
            this.isChargingAttaqueMulti = true;
            this.listeAdversaires = listeAdversaires;
            this.disableAllActionButtons();
        }
    }

    attaque_magique_lourde(Adversaire){
        if(this.PM >= this.Dépense_magique && this.alive){
            Adversaire.getDammaged(this.Attaque_Magique);
            this.PM = this.PM -this.Dépense_magique;
            this.textPM.textContent = this.PM;
            this.disableAllActionButtons();
        }
    }
    
    declencheMagie() {
        if(this.PM >=  this.Dépense_magique && this.alive) {
            if (darkModeEnabled) {
                this.getImg().style.backgroundColor = "black";
            } else {
                this.getImg().style.backgroundColor = "bisque";
            }
            if(this.isChargingAttaque) {
                this.cible.getDammaged(this.Attaque_Magique);
                this.PM = this.PM - this.Dépense_magique;
                this.isChargingAttaque = false;
                this.enableAllActionButtons();
            }
            if(this.isChargingSoin) {
                if(this.cible.getPV > 0) {
                    this.cible.getHealed(this.Attaque_Magique);
                }
                this.PM =this.PM - this.Dépense_magique;
                this.isChargingSoin = false;
                this.enableAllActionButtons();
            }
            if(this.isChargingSoinMulti) {
                this.declenche_soin_multi();
                this.PM =this.PM - this.Dépense_magique;
                this.isChargingSoinMulti = false;
                this.enableAllActionButtons();
            }
            if(this.isChargingResurect && this.cible.getPV() <= 0){
                this.cible.getHealed(2);
                this.cible.setAlive();
                this.PM = this.PM - this.Dépense_magique;
                this.isChargingResurect = false;
                this.enableAllActionButtons();
            }
            if(this.isChargingAttaqueMulti) {
                this.declenche_attaque_multi();
                this.PM = this.PM - this.Dépense_magique;
                this.isChargingAttaqueMulti = false;    
                this.enableAllActionButtons();
            }
            this.textPM.textContent = this.PM;
        }
    }

    soin_simple(Copain) {
        if(this.PM >=  this.Dépense_magique && this.alive) {
            this.isChargingSoin = true;
            this.cible = Copain;
            this.getImg().style.backgroundColor = "blue";
            this.disableAllActionButtons();
        }
    }

    resurect(Copain){
        if(this.PM >=  this.Dépense_magique && this.alive) {
            this.isChargingResurect = true;
            this.cible = Copain;
            this.getImg().style.backgroundColor = "blue";
            if (darkModeEnabled) {
                this.cible.getImg().style.backgroundColor = "black";
            } else {
                this.cible.getImg().style.backgroundColor = "bisque";
            }
            this.disableAllActionButtons();
        }
    }
    
    soin_multi(listeCopains) {
        if(this.PM >=  this.Dépense_magique && this.alive) {
            this.listeCopains_a_soigner = listeCopains;
            this.isChargingSoinMulti = true;
            this.getImg().style.backgroundColor = "blue";
            this.disableAllActionButtons();
        }
    }

    soin_rapide(Copain) {
        if(this.PM >=  this.Dépense_magique && this.alive) {
            this.cible= Copain;
            this.PM= this.PM - this.Dépense_magique
            this.textPM.textContent = this.PM;
            if(this.cible.getPV() > 0) {
                this.cible.getHealed(4);
            }
        }
    }

    declenche_soin_multi(){
        if(this.PM >=  this.Dépense_magique && this.alive) {
            if(this.isChargingSoinMulti){
                for (let i = 0 ; i < this.listeCopains_a_soigner.length; i++) {
                    if(this.listeCopains_a_soigner[i].getPV() > 0) {
                        this.listeCopains_a_soigner[i].getHealed(2);
                    }
                }
                this.isChargingSoinMulti = false; 
            }
        }
    }

    declenche_attaque_multi(){
        if(this.PM >=  this.Dépense_magique && this.alive) {
            if(this.isChargingAttaqueMulti){
                for (let i = 0 ; i < this.listeAdversaires.length; i++) {
                    this.listeAdversaires[i].getDammaged(this.Attaque_Magique);
                }
                this.isChargingAttaqueMulti = false; 
            }
        }
    }
    getHealed(PV_Plus){
        this.PV = this.PV + PV_Plus;
        if(this.PV >= this.PVMax) {
            this.PV = this.PVMax;
        }
        this.textPV.textContent = this.PV;
    }

    setPV(PV){
        this.PV=PV;
    }

    setPVMax(PVMax){
        this.PVMax=PVMax;
    }

    setTextPV(TextPV, PV){
        this.textPV = TextPV;
        this.textPV.textContent = PV;
    }

    setPM(PM){
        this.PM=PM;

    }

    setPMMax(PMMax){
        this.PMMax=PMMax
    }

    setTextPMMax(TextPMMax, PMMax){
        this.textPMMax= TextPMMax
        this.textPMMax.textContent = "/" + PMMax
    }

     setTextPVMax(TextPVMax, PVMax){
        this.textPVMax= TextPVMax
        this.textPVMax.textContent = "/" + PVMax
    }

    setTextPM(TextPM, PM){
        this.textPM =TextPM
        this.textPM.textContent = PM
    }

    setImg(img){
        this.img=img;
    }

    setAttackButton(attack_btn) {
        this.attackBtn = attack_btn;
    }

    setMagicDirectAttackButton(direct_attack_magie_btn) {
        this.directMagicAttackBtn = direct_attack_magie_btn;
    }

    setMagicAttackButton(attack_magie_btn) {
        this.magicAttackBtn = attack_magie_btn;
    }  
    
    setMultiSoinButton(soin_multi_btn) {
        this.healAllBtn = soin_multi_btn;
    }


    setSoinButton(soin_btn) {
        this.healBtn = soin_btn;
    }

    setResurectButton(Resurection_btn) {
        this.resurectnBtn = Resurection_btn;
    }
    
    setHeavyAttackButton(heavy_attack_magie_btn) {
        this.attackMagieBtn = heavy_attack_magie_btn;
    }

    setMagicDirectAttackButton(direct_attack_magie_btn) {
        this.directAttackMagieBtn = direct_attack_magie_btn;
    }

    setQuickHealButton(soin_rapide_btn) {
        this.soinRapideBtn = soin_rapide_btn;
    }
}









