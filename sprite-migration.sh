# This will get most of them.
# The rest will need to be done manually

# Do PKMN
set -x
set -e
# for i in {1..9}
# do
#     curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-00${i}.png?alt=media" \
#         --output "./images/sprites/pokemon/potw-00${i}.png"
#     curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-00${i}-shiny.png?alt=media" \
#         --output "./images/sprites/pokemon/potw-00${i}-shiny.png"
# done

# for i in {10..99}
# do
#     curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-0${i}.png?alt=media" \
#         --output "./images/sprites/pokemon/potw-0${i}.png"
#     curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-0${i}-shiny.png?alt=media" \
#         --output "./images/sprites/pokemon/potw-0${i}-shiny.png"
# done

# for i in {100..492}
# do
#     curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-${i}.png?alt=media" \
#         --output "./images/sprites/pokemon/potw-${i}.png"
#     curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-${i}-shiny.png?alt=media" \
#         --output "./images/sprites/pokemon/potw-${i}-shiny.png"
# done

# PKMN one-offs
pkId="413-plant-female"
curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-${pkId}.png?alt=media" \
    --output "./images/sprites/pokemon/potw-${pkId}.png"
curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-${pkId}-shiny.png?alt=media" \
    --output "./images/sprites/pokemon/potw-${pkId}-shiny.png"

# # Do ITEMS
# ITEMLIST=$(cat shared/src/type-item.ts | head -n2 | tail -n1)
# echo "${ITEMLIST}"
# # Split up list
# IFS=' | '
# read -a ITEMARR <<< "$ITEMLIST"
# for item in "${ITEMARR[@]}"
# do
#     sprite=$(echo "$item" | sed "s/'//g")
#     curl "https://firebasestorage.googleapis.com/v0/b/pokemon-of-the-week.appspot.com/o/badges%2Fpotw-item-${sprite}.png?alt=media" \
#         --output "./images/sprites/items/potw-item-${sprite}.png"
# done