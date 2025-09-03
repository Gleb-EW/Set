import path from 'path';

export default {
    entry: './src/team.js',
    output: {
        filename: 'bundle.js',
        path: path.resolve('./dist'),
    },
    mode: 'development',
};

