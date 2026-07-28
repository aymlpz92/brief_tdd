
# Test-Driven Development(TDD)

## Pourquoi utiliser le TDD ?

Dans une approche traditionnel, un développeur peut avoir tendance à se concentrer sur le code puis si le temps lui permet, il fait des tests. Le TDD permet d'améliorer la qualité des logiciels, de réduire les bugs et les rends plus maintenables. Forcément, si l'on écrit les tests avant chaque fonctionnalité, cela incite à créer du code de qualité et de se rendre compte à chaque nouvelle étape si ça fonctionne comme prévu ou non, ce qui à tendance à faire perdre beaucoup de temps lorsqu'il y des gros blocs de code à tester et que l'on a fait des erreurs ou que l'on à pas gérer tous les cas attendus.

## Les bonne pratiques du TDD

Le TDD suit un cycle en 3 étapes : Red, Green et Refactor.

Une étape importante avant d'effectuer ce cycle est de lister les cas que l'on veut tester.

Ensuite on choisi un cas parmi ceux que l'on a défini, on écris le test(Red) et on écris le code le plus minimaliste possible pour que le test passe(Green). Une fois le test passé, on peut améliorer le code et sa structure puis revérifier que le test passe toujours(Refactor).

Voici quelques bonnes pratiques en architecture TDD :

- **Code minimaliste, se concentrer sur les tests :** Chaque test valide un aspect d'une fonctionnalité.
- **Suivre le cycle Red-Green-Refactor :** Ne pas écrire de code avant d'avoir écris un test raté.
- **Eviter la dépendance entre les tests :** Permet de prévenir des erreurs inattendues.
- **Tester les cas limites :** Réfléchir au différents cas possibles comme des inputs vides, donnée importante, type inattendue.
- **Automatiser les tests :** Utiliser des outils de CI pour effectuer des tests automatisés à chaque commit.

## Avantages et limites du TDD

| Avantages                                  | Inconvénients                          |
| ------------------------------------------ | -------------------------------------- |
| Augmente la qualité du code                | Risque de répétition, redondance       |
| Détection et correction rapide des erreurs | Augmente la quantité de code           |
| Tests isolés                               | Confiance potentiellement fausse       |
| Réduit la complexité lors du debogage      | Incompatibilité avec certains systèmes |
| Plus simple à maintenir                    |                                        |
