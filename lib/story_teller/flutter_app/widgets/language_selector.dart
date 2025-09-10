import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../provider/story_provider.dart';


class LanguageSelector extends StatelessWidget {
  const LanguageSelector({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<StoryProvider>(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const Text(
          'Language',
          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            OutlinedButton(
              onPressed: () => provider.cycleLanguage(),
              child: const Text('Change Language'),
            ),
            const SizedBox(width: 12),
            Text(provider.language, style: const TextStyle(fontSize: 16)),
          ],
        ),
      ],
    );
  }
}