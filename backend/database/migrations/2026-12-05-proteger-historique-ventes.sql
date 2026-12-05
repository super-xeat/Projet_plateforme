-- À lancer une seule fois sur la base en ligne (Aiven), par exemple depuis MySQL Workbench.
-- Avant : supprimer un produit effaçait ses lignes dans les commandes passées (ON DELETE CASCADE).
-- Après : la suppression d'un produit déjà commandé est refusée (ON DELETE RESTRICT),
--         l'API répond 409 et l'historique des ventes reste intact.

ALTER TABLE product_commande DROP FOREIGN KEY product_commande_ibfk_2;

ALTER TABLE product_commande
  ADD CONSTRAINT product_commande_ibfk_2
  FOREIGN KEY (id_product) REFERENCES product (id_product) ON DELETE RESTRICT;
