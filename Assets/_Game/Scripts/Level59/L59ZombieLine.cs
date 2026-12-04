using System.Collections.Generic;
using UnityEngine;

// Picks the next zombie for actions that are not dropped directly on a zombie
// (CerealMilk, Sunflower, Phone). Same rules as Level59ListZombieController.
public class L59ZombieLine : MonoBehaviour
{
    [SerializeField] private List<L59Zombie> zombies = new List<L59Zombie>();

    private bool sortFront;

    public void SetSortFront(bool value)
    {
        sortFront = value;
    }

    public L59Zombie FindNext()
    {
        if (sortFront)
        {
            for (int i = zombies.Count - 1; i >= 0; i--)
            {
                if (IsFree(zombies[i])) return zombies[i];
            }
        }
        else
        {
            for (int i = 0; i < zombies.Count; i++)
            {
                if (IsFree(zombies[i])) return zombies[i];
            }
        }
        return null;
    }

    public void Act(L59Item item)
    {
        L59Zombie z = FindNext();
        if (z != null) z.Act(item);

        // Sunflower hits two zombies at once.
        if (item == L59Item.Sunflower)
        {
            z = FindNext();
            if (z != null) z.Act(item);
        }
    }

    private static bool IsFree(L59Zombie z)
    {
        return z != null && z.IsAvailable;
    }
}
