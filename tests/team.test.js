import Team from '../src/team.js';
import Character from '../src/character.js';

describe('Team', () => {
    let team;
    let char1, char2, char3;

    beforeEach(() => {
        team = new Team();
        char1 = new Character('Alice');
        char2 = new Character('Bob');
        char3 = new Character('Charlie');
    });

    test('add добавляет персонажа', () => {
        team.add(char1);
        expect(team.members.has(char1)).toBe(true);
    });

    test('add выбрасывает ошибку при добавлении дублирующего персонажа', () => {
        team.add(char1);
        expect(() => team.add(char1)).toThrow('Персонаж уже в команде');
    });

    test('addAll добавляет несколько персонажей без дубликатов', () => {
        team.addAll(char1, char2, char1);
        expect(team.members.size).toBe(2);
        expect(team.members.has(char1)).toBe(true);
        expect(team.members.has(char2)).toBe(true);
    });

    test('toArray возвращает массив персонажей', () => {
        team.addAll(char1, char2);
        const arr = team.toArray();
        expect(Array.isArray(arr)).toBe(true);
        expect(arr).toContain(char1);
        expect(arr).toContain(char2);
    });
});
