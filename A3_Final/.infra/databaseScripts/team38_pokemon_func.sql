CREATE OR REPLACE FUNCTION archive_by_month(month_param INT)
RETURNS VOID AS $$
BEGIN
    INSERT INTO ArchivedBattles (battle_id, pokemon_1_id, pokemon_2_id, battle_date, archive_date)
    SELECT battle_id, pokemon_1_id, pokemon_2_id, battle_date, NOW()
    FROM pokemon_battle
    WHERE EXTRACT(MONTH FROM battle_date) = month_param;
    INSERT INTO PokemonBattleHist(battle_id  ,   pokemon_1_id  ,   pokemon_2_id  ,   battle_date  ,    winner_pokemon_id,
 battle_duration  , battle_log  )
  SELECT  battle_id  ,  pokemon_1_id  , pokemon_2_id  ,  battle_date  , winner_pokemon_id, battle_duration  , battle_log  FROM PokemonBattle WHERE EXTRACT(MONTH FROM battle_date) = month_param;

    DELETE FROM PokemonBattle
    WHERE EXTRACT(MONTH FROM battle_date) = month_param;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION archive_by_days(days_after INT)
RETURNS VOID AS $$
BEGIN
    INSERT INTO ArchivedBattles (battle_id, pokemon_1_id, pokemon_2_id, battle_date, archive_date)
    SELECT battle_id, pokemon_1_id, pokemon_2_id, battle_date, NOW()
    FROM PokemonBattle
    WHERE battle_date <= NOW() - INTERVAL '1 day' * days_after;
    INSERT INTO PokemonBattleHist(battle_id  ,   pokemon_1_id  ,   pokemon_2_id  ,   battle_date  ,    winner_pokemon_id,
 battle_duration  , battle_log  )
  SELECT  battle_id  ,  pokemon_1_id  , pokemon_2_id  ,  battle_date  , winner_pokemon_id, battle_duration  , battle_log FROM PokemonBattle WHERE battle_date <= NOW() - INTERVAL '1 day' * days_after;
    DELETE FROM PokemonBattle
    WHERE battle_date <= NOW() - INTERVAL '1 day' * days_after;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION archive_by_limit(battle_limit INT)
RETURNS VOID AS $$
BEGIN
    INSERT INTO ArchivedBattles (battle_id, pokemon_1_id, pokemon_2_id, battle_date, archive_date)
    SELECT battle_id, pokemon_1_id, pokemon_2_id, battle_date, NOW()
    FROM PokemonBattle
    WHERE battle_id <= (SELECT MIN(battle_id) + battle_limit - 1 FROM PokemonBattle);
    INSERT INTO PokemonBattleHist (battle_id  ,   pokemon_1_id  ,   pokemon_2_id  ,   battle_date  ,    winner_pokemon_id,
 battle_duration  , battle_log  )
  SELECT  battle_id  ,  pokemon_1_id  , pokemon_2_id  ,  battle_date  , winner_pokemon_id, battle_duration  , battle_log  FROM PokemonBattle WHERE battle_id <= (SELECT MIN(battle_id) + battle_limit - 1 FROM PokemonBattle);
    DELETE FROM PokemonBattle
    WHERE battle_id <= (SELECT MIN(battle_id) + battle_limit - 1 FROM PokemonBattle);
END;
$$ LANGUAGE plpgsql;
