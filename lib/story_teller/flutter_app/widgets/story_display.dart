import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../provider/story_provider.dart';


class StoryDisplay extends StatelessWidget {
  const StoryDisplay({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = Provider.of<StoryProvider>(context);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        const SizedBox(height: 24),
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: Colors.blue.withOpacity(0.1),
            borderRadius: BorderRadius.circular(8),
            border: Border.all(color: Colors.blue.shade200),
          ),
          child: Text(
            provider.storyText,
            style: const TextStyle(fontSize: 16),
          ),
        ),
        const SizedBox(height: 16),
        SizedBox(
          width: double.infinity,
          child: ElevatedButton.icon(
            icon: const Icon(Icons.play_circle_outline),
            label: const Text('Play Again'),
            onPressed: () => provider.replayStory(),
          ),
        ),
      ],
    );
  }
}