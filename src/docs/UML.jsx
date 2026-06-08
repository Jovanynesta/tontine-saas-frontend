export default function UML() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Documentation UML — TontineSaaS</h1>
          <p className="text-gray-500 mt-2">Diagrammes PlantUML du système</p>
        </div>

        <section className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Diagramme de classes</h2>
          <pre className="bg-gray-900 text-green-400 p-6 rounded-xl text-sm overflow-x-auto whitespace-pre">{`@startuml
skinparam classAttributeIconSize 0

class User {
  +id: int
  +nom: string
  +prenom: string
  +email: string
  +telephone: string
  +password: string
  +role: enum
  +date_inscription: datetime
  --
  +tontines(): Collection<Tontine>
  +contributions(): Collection<Contribution>
  +notifications(): Collection<Notification>
}

class Tontine {
  +id: int
  +nom: string
  +description: text
  +montant_cotisation: decimal
  +frequence: enum
  +devise: string
  +date_debut: date
  +date_fin: date
  +statut: enum
  +nombre_max_membres: int
  +tour_actuel: int
  +total_tours: int
  --
  +membres(): Collection<Member>
  +contributions(): Collection<Contribution>
  +schedules(): Collection<Schedule>
  +beneficiaireActuel(): Member
  +genererCalendrier(): void
  +avancerTour(): void
}

class Member {
  +id: int
  +user_id: int
  +tontine_id: int
  +ordre_beneficiaire: int
  +statut: enum
  +date_adhesion: date
  --
  +user(): User
  +tontine(): Tontine
  +contributions(): Collection<Contribution>
}

class Contribution {
  +id: int
  +member_id: int
  +tontine_id: int
  +montant: decimal
  +tour: int
  +date_paiement: datetime
  +statut: enum
  +methode_paiement: string
  --
  +member(): Member
  +tontine(): Tontine
}

class Schedule {
  +id: int
  +tontine_id: int
  +member_id: int
  +tour: int
  +date_prevue: date
  +statut: enum
  +montant_recu: decimal
  --
  +tontine(): Tontine
  +beneficiaire(): Member
}

class Notification {
  +id: int
  +user_id: int
  +titre: string
  +message: text
  +type: enum
  +lue: boolean
  +date: datetime
  --
  +user(): User
}

class ActivityLog {
  +id: int
  +user_id: int
  +tontine_id: int
  +action: string
  +details: text
  +type: string
  +date: datetime
}

User "1" -- "*" Member
User "1" -- "*" Notification
Tontine "1" -- "*" Member
Tontine "1" -- "*" Contribution
Tontine "1" -- "*" Schedule
Member "1" -- "*" Contribution
Schedule "*" -- "1" Member : beneficiaire
@enduml`}</pre>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Diagramme de séquence — Création de tontine</h2>
          <pre className="bg-gray-900 text-green-400 p-6 rounded-xl text-sm overflow-x-auto whitespace-pre">{`@startuml
actor Utilisateur
participant "Frontend\\nReact" as FE
participant "API\\nLaravel" as API
participant "Base de données\\nMySQL" as DB
participant "Service\\nNotification" as NOTIF

Utilisateur -> FE : Clique "Nouvelle tontine"
FE -> FE : Affiche formulaire\\n(config rapide disponible)
Utilisateur -> FE : Remplit formulaire\\n(ou sélectionne config rapide)
FE -> API : POST /api/v1/tontines
API -> API : Valide les données\\n(FormRequest)
API -> DB : Crée la tontine
API -> DB : Ajoute le créateur\\ncomme premier membre
API -> API : Génère le calendrier\\nautomatique des tours
API -> DB : Crée les entrées Schedule
API -> NOTIF : Envoie notification\\nde création
NOTIF -> DB : Sauvegarde notification
API --> FE : 201 Created + données tontine
FE -> FE : Toast "Tontine créée !"
FE -> Utilisateur : Redirige vers détails
@enduml`}</pre>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Diagramme de séquence — Cotisation</h2>
          <pre className="bg-gray-900 text-green-400 p-6 rounded-xl text-sm overflow-x-auto whitespace-pre">{`@startuml
actor Membre
participant "Frontend\\nReact" as FE
participant "API\\nLaravel" as API
participant "Base de données\\nMySQL" as DB
participant "Service\\nPaiement" as PAY
participant "Service\\nNotification" as NOTIF
participant "Scheduler\\nLaravel" as SCHED

== Paiement de cotisation ==
Membre -> FE : Accède aux cotisations
FE -> API : GET /api/v1/contributions?tontine_id=X
API -> DB : Récupère cotisations du tour
API --> FE : Liste des cotisations
Membre -> FE : Clique "Payer"
FE -> API : POST /api/v1/contributions
API -> API : Valide montant et tour
API -> PAY : Traite le paiement
PAY --> API : Confirmation paiement
API -> DB : Met à jour statut = "payee"
API -> DB : Met à jour total_collecte
API -> NOTIF : Notification admin
API --> FE : 200 OK
FE -> Membre : Toast "Cotisation enregistrée !"

== Vérification automatique ==
SCHED -> API : Tâche planifiée quotidienne
API -> DB : Vérifie cotisations en retard
API -> NOTIF : Envoie rappels automatiques
NOTIF -> Membre : Email/SMS de rappel

== Tour complet ==
API -> DB : Vérifie si toutes les\\ncotisations du tour sont payées
API -> DB : Attribue le montant\\nau bénéficiaire
API -> DB : Avance au tour suivant
API -> NOTIF : Notifie tous les membres
@enduml`}</pre>
        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Diagramme de cas d&apos;utilisation</h2>
          <pre className="bg-gray-900 text-green-400 p-6 rounded-xl text-sm overflow-x-auto whitespace-pre">{`@startuml
left to right direction
skinparam packageStyle rectangle

actor "Utilisateur" as User
actor "Administrateur" as Admin
actor "Système" as System

rectangle "TontineSaaS" {
  usecase "S'inscrire" as UC1
  usecase "Se connecter" as UC2
  usecase "Réinitialiser mot de passe" as UC3
  usecase "Créer une tontine" as UC4
  usecase "Configurer une tontine" as UC5
  usecase "Rejoindre une tontine" as UC6
  usecase "Payer une cotisation" as UC7
  usecase "Voir le tableau de bord" as UC8
  usecase "Consulter les rapports" as UC9
  usecase "Gérer les membres" as UC10
  usecase "Voir les notifications" as UC11
  usecase "Modifier son profil" as UC12
  usecase "Générer le calendrier" as UC13
  usecase "Envoyer des rappels" as UC14
  usecase "Suivre les retards" as UC15
  usecase "Attribuer le bénéficiaire" as UC16
}

User --> UC1
User --> UC2
User --> UC3
User --> UC4
User --> UC5
User --> UC6
User --> UC7
User --> UC8
User --> UC11
User --> UC12

Admin --> UC9
Admin --> UC10

System --> UC13
System --> UC14
System --> UC15
System --> UC16

UC4 ..> UC5 : <<include>>
UC4 ..> UC13 : <<include>>
UC7 ..> UC16 : <<extend>>
@enduml`}</pre>
        </section>
      </div>
    </div>
  );
}
